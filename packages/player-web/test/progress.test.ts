import assert from 'node:assert/strict';

// Two independently mounted players share storage. Deliver storage events by hand
// so we can reproduce writes from a stale tab before the browser delivers one.
let raw: string | null = null;
const events = new EventTarget();
Object.defineProperty(globalThis, 'window', { value: events });
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: () => raw,
  setItem: (_key: string, value: string) => { raw = value; },
} });
const dispatch = (key: string | null) => events.dispatchEvent(Object.assign(new Event('storage'), { key }));
const tab = async (id: string) => (await import(`../src/lib/progress.ts?tab=${id}`)).progress;
const a = await tab('a'), b = await tab('b');
const answer = { complete: true, data: { value: '5' } };
a.set('vectors', 'dot', answer);
assert.equal(a.revision('vectors', 'dot'), 0);
assert.equal(b.get('vectors', 'dot'), undefined);
b.set('vectors', 'length', answer);
assert.equal(b.get('vectors', 'dot').complete, true);
assert.ok(b.revision('vectors', 'dot') > 0);
assert.equal(b.revision('vectors', 'length'), 0);

let updates = 0;
const unsubscribe = a.subscribe(() => updates++);
dispatch('tome.theme');
assert.equal(updates, 0);
dispatch('tome.progress.v1');
dispatch('tome.progress.v1');
assert.equal(updates, 1);
assert.deepEqual(a.snapshot(), b.snapshot());
assert.equal(a.revision('vectors', 'dot'), 0);
assert.ok(a.revision('vectors', 'length') > 0);
unsubscribe();

b.set('spanish', 'deck#abc', { complete: false, data: { box: 1 } });
a.reset('vectors');
assert.ok(a.revision('vectors', 'unsubmitted') > 0);
assert.ok(a.revision('spanish', 'deck') > 0);
assert.equal(a.revision('spanish', 'other'), 0);
b.set('spanish', 'other', answer);
assert.equal(b.get('vectors', 'dot'), undefined);
assert.equal(b.get('vectors', 'length'), undefined);
assert.equal(b.get('spanish', 'deck#abc').data.box, 1);

const row = { key: 'spanish:other', complete: false, updatedAt: b.get('spanish', 'other').updatedAt };
a.merge([row]);
assert.equal(a.get('spanish', 'other').complete, true);
a.merge([{ ...row, updatedAt: '9999-12-31T23:59:59.999Z' }]);
assert.equal(a.get('spanish', 'other').complete, false);
raw = null;
dispatch(null);
assert.deepEqual(a.snapshot(), {});
assert.deepEqual(b.snapshot(), {});
assert.equal(updates, 1);
console.log('progress: tab edits, resets, sync conflicts and storage events passed');
