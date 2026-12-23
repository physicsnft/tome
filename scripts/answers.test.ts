import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { checkBlank, checkTableCell, parseDecimal, parseFillBlank, parseLesson, validateWidget } from '@tome/core';
import { moveItem } from '../packages/player-web/src/widgets/Ordering.tsx';
import { restoreSliders } from '../packages/player-web/src/lib/useSliders.ts';
import { Md } from '../packages/player-web/src/render/Inline.tsx';

const shuffled = [3, 0, 1, 2];
assert.deepEqual(moveItem(shuffled, 0, 3), [0, 1, 2, 3]);
assert.deepEqual(moveItem(shuffled, 3, 0), [2, 3, 0, 1]);
assert.deepEqual(moveItem(shuffled, 1, 2), [3, 1, 0, 2]);
assert.deepEqual(shuffled, [3, 0, 1, 2]);
const params = [{ name: 'x', min: -1, max: 1, step: 0.1, default: 0.2 }, { name: 'y', min: 1, max: 10, value: 5 }];
assert.deepEqual(restoreSliders(params, { x: -0.3, y: 7, removed: 1 }), { x: -0.3, y: 7 });
assert.deepEqual(restoreSliders(params, { x: 0.15, y: 11 }), { x: 0.2, y: 5 });
assert.deepEqual(restoreSliders(params, { x: NaN }), { x: 0.2, y: 5 });

const choice = {
  id: 'choices', type: 'multiple-choice', prompt: 'Pick the vowels.',
  options: [{ text: 'a', correct: true }, { text: 'e', correct: true }, { text: 'z' }],
};
assert.match(validateWidget(choice).join(), /multiple: true/);
assert.match(validateWidget({ ...choice, multiple: false }).join(), /multiple: true/);
assert.deepEqual(validateWidget({ ...choice, multiple: true }), []);
assert.deepEqual(validateWidget({ ...choice, options: choice.options.slice(1) }), []);
assert.ok(validateWidget({ ...choice, options: [null, null] }).length);
assert.ok(validateWidget({ ...choice, params: 'oops' }).length);
assert.ok(validateWidget({ type: 'simulation', id: 'sim', state: 'oops', params: [null] }).length);

for (const text of ['{{ }}', '{{yes|}}', '{{|no}}', '{{=abc}}', '{{=2kg}}', '{{=1~}}', '{{=1~-1}}', '{{=1~2~3}}']) {
  const issues = validateWidget({ type: 'fill-blank', id: 'fill', text: 'First {{ok}} then ' + text });
  assert.match(issues.join(), /Blank 2/, text);
}
for (const input of ['', ' ', '1.2.3', '2kg', '2e', 'Infinity', '1e500', '0x10', '1,2,3']) {
  assert.equal(parseDecimal(input), null, input);
}
assert.equal(parseDecimal(' +.5e-2 '), 0.005);
assert.equal(parseDecimal('-1,5'), -1.5);
assert.equal(parseDecimal('−4'), -4);
assert.equal(parseDecimal(' −1,5e−2 '), -0.015);
assert.equal(parseDecimal('2−1'), null);
assert.equal(parseDecimal('−−4'), null);
assert.ok(checkBlank(parseFillBlank('{{=-4}}').blanks[0], '−4'));
const { blanks, problems } = parseFillBlank('{{ Yes | Y }} {{=1~0.1}} {{=0}}');
assert.deepEqual(problems, []);
assert.equal(checkBlank(blanks[0], ' y '), true);
assert.equal(checkBlank(blanks[0], ' y ', true), false);
assert.equal(checkBlank(blanks[0], ' Yes ', true), true);
assert.equal(checkBlank(blanks[1], '1,1'), true);
assert.equal(checkBlank(blanks[1], '1.11'), false);
assert.equal(checkBlank(blanks[1], '1.1 unit'), false);
assert.equal(checkBlank(blanks[2], ''), false);
assert.equal(checkBlank(blanks[2], '1e-10'), false);
assert.equal(checkBlank(blanks[2], '0'), true);

const table = {
  id: 'growth', type: 'table-input', prompt: 'Choose the height.', mode: 'choose',
  columns: ['Height', 'Name'], rows: ['Tray A'], options: ['1,1', 'Dry  pea'],
  cells: [[{ answer: 1, tolerance: 0.1 }, { answer: 'Seed', alternatives: ['dry pea'] }]],
};
assert.deepEqual(validateWidget(table), []);
assert.match(validateWidget({ ...table, options: undefined }).join(), /options/);
assert.match(validateWidget({ ...table, options: ['1kg', 'Seed'] }).join(), /Row 1, column 1/);
assert.match(validateWidget({ ...table, columns: ['Height'] }).join(), /Row 1 has 2 cells/);
assert.match(validateWidget({ ...table, rows: ['A', 'B'] }).join(), /row label/);
assert.match(validateWidget({ ...table, cells: [['given', null]] }).join(), /editable/);
assert.match(validateWidget({ ...table, cells: [[null, { answer: '  ' }]] }).join(), /non-empty/);
assert.deepEqual(validateWidget({ ...table, mode: 'type', options: undefined, rows: undefined }), []);
assert.equal(checkTableCell({ answer: 1, tolerance: 0.1 }, '1.1'), true);
assert.equal(checkTableCell({ answer: 1, tolerance: 0.1 }, '1.11'), false);
assert.equal(checkTableCell({ answer: 'one', alternatives: [1] }, '1.0'), true);
assert.equal(checkTableCell({ answer: 0 }, ''), false);

const writing = { id: 'name', type: 'free-text', prompt: 'What emerges first?', grading: 'pattern', pattern: '^root$' };
assert.deepEqual(validateWidget({ ...writing, minLength: 4, maxLength: 4 }), []);
assert.match(validateWidget({ ...writing, minLength: 15, maxLength: 10 }).join(), /minLength/);
assert.match(validateWidget({ ...writing, pattern: '^(root$' }).join(), /regular expression/);

const deck = { id: 'recall', type: 'flashcards', cards: [{ front: 'Pea', back: 'Seed' }, { front: 'Pea', back: 'Legume' }] };
assert.deepEqual(validateWidget(deck), []);
assert.match(validateWidget({ ...deck, spaced: true }).join(), /Cards 1 and 2/);

// Actual course exercises put blanks in inline code, math and emphasis.
for (const [path, count] of [
  ['python/lessons/02-variables-and-numbers.md', 4],
  ['vectors/lessons/02-length.md', 6],
  ['spanish/lessons/02-pedir.md', 2],
  ['biology/lessons/02-the-leaf.md', 3],
] as const) {
  const lesson = parseLesson(path, readFileSync('packages/player-web/public/courses/' + path, 'utf8'));
  const widget = lesson.widgets.find((w) => w.type === 'fill-blank')!;
  const { tokenised, blanks, problems } = parseFillBlank(widget.text as string);
  assert.deepEqual(problems, [], path);
  const slots = blanks.map((_, i) => createElement('input', { key: i }));
  const html = renderToStaticMarkup(createElement(Md, { src: tokenised, slots }));
  assert.equal(html.match(/<input/g)?.length, count, path);
  assert.ok(!html.includes('\u2063'), path);
}
console.log('Answer validation, grading and fill-blank rendering passed.');
