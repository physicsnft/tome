import { createContext, useContext } from 'react';
import { useSyncExternalStore } from 'react';

/** Progress shared between tabs, keyed by (courseId, widgetId). */
export type WidgetState = { complete: boolean; data?: unknown; updatedAt?: string };
type Store = Record<string, WidgetState>;

const KEY = 'tome.progress.v1';
let store: Store = {};
let saved: string | null = null;
const subs = new Set<() => void>();
const notify = () => subs.forEach((f) => f());

// Widgets initialise their controls from progress on mount. Remount only the affected
// controls on external edits, never on a learner's own keystroke or card grade.
const revisions = new Map<string, number>();
let revision = 0;
const invalidate = (key: string) => revisions.set(key.split('#')[0], ++revision);

// Storage events are queued. Read the current value before each edit too, so another
// tab's latest answers (or deletions) survive even if its event hasn't arrived yet.
function refresh(): boolean {
  let raw: string | null;
  let next: Store;
  try {
    raw = localStorage.getItem(KEY);
    if (raw === saved) return false;
    next = JSON.parse(raw ?? '{}') ?? {};
  } catch { return false; }
  for (const key of new Set([...Object.keys(store), ...Object.keys(next)])) {
    if (JSON.stringify(store[key]) !== JSON.stringify(next[key])) invalidate(key);
  }
  saved = raw;
  store = next;
  return true;
}
refresh();
if (typeof window !== 'undefined') window.addEventListener('storage', (event) => {
  if ((event.key === KEY || event.key === null) && refresh()) notify();
});

function commit(next: Store) {
  const raw = JSON.stringify(next);
  localStorage.setItem(KEY, raw);
  saved = raw;
  store = next;
  notify();
}

export const progress = {
  get(courseId: string, widgetId: string): WidgetState | undefined { return store[`${courseId}:${widgetId}`]; },
  revision(courseId: string, widgetId: string) {
    return Math.max(revisions.get(courseId + ':') ?? 0, revisions.get(`${courseId}:${widgetId}`) ?? 0);
  },
  set(courseId: string, widgetId: string, s: WidgetState) {
    refresh();
    commit({ ...store, [`${courseId}:${widgetId}`]: { ...s, updatedAt: new Date().toISOString() } });
  },
  /** Apply rows pulled from the platform; local wins on ties so an in-flight answer is never clobbered. */
  merge(rows: { key: string; complete: boolean; data?: unknown; updatedAt: string }[]) {
    refresh();
    const next = { ...store };
    for (const r of rows) {
      const cur = next[r.key];
      if (cur && (cur.updatedAt ?? '') >= r.updatedAt) continue;
      next[r.key] = { complete: r.complete, data: r.data, updatedAt: r.updatedAt };
      invalidate(r.key);
    }
    commit(next);
  },
  rowsSince(since: string) { return Object.entries(store).filter(([, v]) => (v.updatedAt ?? '') > since).map(([key, v]) => ({ key, complete: v.complete, data: v.data, updatedAt: v.updatedAt! })); },
  reset(courseId: string) {
    refresh();
    invalidate(courseId + ':');
    commit(Object.fromEntries(Object.entries(store).filter(([k]) => !k.startsWith(courseId + ':'))));
  },
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
  snapshot: () => store,
};

/** A `:::listening` group listens for wrong answers from the widgets it wraps, to reset its play limit per attempt. */
export const GroupCtx = createContext<{ onSave: (complete: boolean) => void } | null>(null);

export function useWidgetState<T>(courseId: string, widgetId: string) {
  const all = useSyncExternalStore(progress.subscribe, progress.snapshot);
  const group = useContext(GroupCtx);
  const s = all[`${courseId}:${widgetId}`];
  return {
    complete: !!s?.complete,
    data: s?.data as T | undefined,
    save: (data: T, complete?: boolean) => { const c = complete ?? !!s?.complete; group?.onSave(c); progress.set(courseId, widgetId, { complete: c, data }); },
  };
}

export function useProgress() { return useSyncExternalStore(progress.subscribe, progress.snapshot); }
