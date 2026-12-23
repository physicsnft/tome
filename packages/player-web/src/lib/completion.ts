import { isGraded, lessonSegments, type ParsedLesson, type WidgetDef } from '@tome/core';
import type { LoadedCourse } from './course.ts';
import type { WidgetState } from './progress.ts';

export const visitId = (lesson: ParsedLesson) => `@lesson/${lesson.id}`;

export const isRequired = (w: WidgetDef) => w.required ?? isGraded(w);
export function pendingExercise(lesson: ParsedLesson, courseId: string, prog: Record<string, WidgetState>, upTo: number) {
  return lessonSegments(lesson).slice(0, upTo + 1).flat()
    .map((i) => lesson.widgets[i])
    .find((w) => isRequired(w) && !prog[`${courseId}:${w.id}`]?.complete);
}
export function lessonDone(lesson: ParsedLesson, courseId: string, prog: Record<string, WidgetState>) {
  const n = lessonSegments(lesson).length - 1;
  if (n && pendingExercise(lesson, courseId, prog, n - 1)) return false;
  const visit = prog[`${courseId}:${visitId(lesson)}`];
  if (visit) return visit.complete;
  // Older releases stored only answers. Preserve earned checkpoints, but
  // never infer completion from an empty checkpoint in an unopened lesson.
  return n > 0 && lessonSegments(lesson).slice(0, n).flat().some((i) => isRequired(lesson.widgets[i]));
}
export function courseProgress(c: LoadedCourse, prog: Record<string, WidgetState>) {
  const id = c.manifest.id;
  const pending = c.lessons.filter((l) => !lessonDone(l, id, prog));
  const last = c.lessons.reduce<ParsedLesson | undefined>((latest, l) => {
    const when = prog[`${id}:${visitId(l)}`]?.updatedAt;
    return when && (!latest || when > prog[`${id}:${visitId(latest)}`].updatedAt!) ? l : latest;
  }, undefined);
  const done = c.lessons.length - pending.length;
  const resume = last && pending.includes(last) ? last : pending[0];
  return { done, total: c.lessons.length, resume: last || done ? resume : undefined };
}
