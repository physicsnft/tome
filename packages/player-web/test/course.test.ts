import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { manifestLessons, packBundle, parseLesson, readManifest, unpackBundle, verifyHashes } from '@tome/core';
import { sourceManifest } from '../../cli/src/source.ts';
import { checkCourseFiles, installBundle, InstallError } from '../src/lib/store.ts';
import { courseProgress, visitId, isRequired } from '../src/lib/completion.ts';
import type { LoadedCourse } from '../src/lib/course.ts';
import type { WidgetState } from '../src/lib/progress.ts';

const source = sourceManifest('examples/print-room');
const zip = readFileSync(`examples/${source.id}-${source.version}.course`);
const files = unpackBundle(zip);
const manifest = readManifest(files);
assert.deepEqual(manifest, source, 'Rebuild The Print Room after editing the source');
assert.deepEqual(verifyHashes(files), []);
checkCourseFiles(manifest, files);
await assert.rejects(installBundle(zip, []), (err) => err instanceof InstallError && err.needsConsent?.origin === 'draft');

const paths = manifestLessons(manifest);
const missingCover = { ...manifest, cover: undefined };
const invalid = { ...files, 'manifest.json': new TextEncoder().encode(JSON.stringify(missingCover)) };
await assert.rejects(installBundle(packBundle(invalid), [], { outsideStore: true }), /cover/);
assert.throws(() => checkCourseFiles(manifest, { ...files, [paths[0]]: new Uint8Array() }), /empty course file/);
const duplicate = structuredClone(manifest);
duplicate.structure[1].lessons.push(paths[0]);
assert.throws(() => checkCourseFiles(duplicate, files), /more than once/);

const lessons = paths.map((path) => parseLesson(path, new TextDecoder().decode(files[path])));
const course: LoadedCourse = { manifest, lessons, installed: true, dir: manifest.id, assetUrl: (p) => p };
const state: Record<string, WidgetState> = {};
assert.equal(courseProgress(course, state).done, 0);
for (const [i, lesson] of lessons.entries()) {
  assert.deepEqual(lesson.problems.filter((p) => p.level === 'error'), []);
  state[`${manifest.id}:${visitId(lesson)}`] = { complete: true, updatedAt: String(i) };
  assert.equal(courseProgress(course, state).done, i);
  for (const widget of lesson.widgets.filter(isRequired)) state[`${manifest.id}:${widget.id}`] = { complete: true };
  const summary = courseProgress(course, state);
  assert.equal(summary.done, i + 1);
  assert.equal(summary.resume, lessons[i + 1]);
}
assert.equal(lessons.length, 5);
assert.equal(state[`${manifest.id}:postcard`], undefined);
for (const title of ['', '[]', '{}']) {
  const parsed = parseLesson('lessons/sample.md', `---\ntitle: ${title}\n---\n# Sample`);
  assert.equal(parsed.frontMatter.title, 'sample');
  assert.match(parsed.problems[0].message, /title/);
}

// New import checks must also accept the store's existing signed courses.
const dir = 'packages/player-web/public/bundles';
for (const file of readdirSync(dir).filter((name) => name.endsWith('.course'))) {
  const bundle = unpackBundle(readFileSync(`${dir}/${file}`));
  checkCourseFiles(readManifest(bundle), bundle);
}
console.log('Course bundles, invalid imports, checkpoints and optional exercises passed.');
