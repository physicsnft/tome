import assert from 'node:assert/strict';
import { parseLesson } from '@tome/core';
import { courseProgress, lessonDone, pendingExercise, visitId } from '../src/lib/completion.ts';
import type { LoadedCourse } from '../src/lib/course.ts';
import type { WidgetState } from '../src/lib/progress.ts';

const lesson = (id: string, body: string) => parseLesson(`lessons/${id}.md`, `---\ntitle: ${id}\n---\n\n# ${id}\n\n${body}`);
const read = lesson('read', 'A reading lesson.');
const empty = lesson('summary', ':::checkpoint\nWell done!\n:::');
const quiz = lesson('quiz', `:::widget type="numeric-input" id="a"
prompt: Two plus two?
answer: 4
:::

:::checkpoint
First part.
:::

:::widget type="numeric-input" id="b"
prompt: Two plus three?
answer: 5
:::

:::checkpoint
Done.
:::`);
const course = { manifest: { id: 'test' }, lessons: [read, empty, quiz] } as LoadedCourse;
const store: Record<string, WidgetState> = {};
const summary = () => courseProgress(course, store);
assert.deepEqual(summary(), { done: 0, total: 3, resume: undefined });
store['test:' + visitId(read)] = { complete: true, updatedAt: '1' };
assert.equal(summary().resume, empty);
store['test:' + visitId(quiz)] = { complete: false, updatedAt: '2' };
assert.equal(summary().resume, quiz);
assert.equal(pendingExercise(quiz, 'test', store, 1)?.id, 'a');
store['test:a'] = { complete: true };
assert.equal(pendingExercise(quiz, 'test', store, 0), undefined);
assert.equal(pendingExercise(quiz, 'test', store, 1)?.id, 'b');
assert.equal(summary().done, 1);
store['test:b'] = { complete: true };
assert.equal(summary().done, 1); // The learner has not reached the end.
store['test:' + visitId(quiz)].complete = true;
assert.equal(summary().done, 2);
assert.equal(summary().resume, empty);
store['test:' + visitId(empty)] = { complete: true, updatedAt: '3' };
assert.deepEqual(summary(), { done: 3, total: 3, resume: undefined });
delete store['test:a'];
assert.equal(lessonDone(quiz, 'test', store), false);
assert.equal(lessonDone(quiz, 'test', { 'test:a': { complete: true }, 'test:b': { complete: true } }), true);
console.log('Lesson completion and library resume passed.');
