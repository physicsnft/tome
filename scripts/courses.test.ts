import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  checkTableCell, manifestLessons, parseLesson, unpackBundle, validateManifest,
  validateWidget, verifyBundle, widgetAssets,
} from '@tome/core';
import { sourceManifest } from '../packages/cli/src/source.ts';

const root = 'packages/player-web/public';
const json = (path: string) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const catalog = json('catalog.json');
const trusted = json('trusted-keys.json');
const dirs = new Set<string>(json('courses/index.json'));
for (const entry of catalog) {
  assert.equal(entry.priceCents, 0, entry.courseId + ' must be free');
  dirs.add(entry.dir);
  const bytes = readFileSync(join(root, entry.bundleUrl));
  assert.equal(bytes.length, entry.sizeBytes, entry.bundleUrl);
  const { signature, hashes, manifest } = verifyBundle(unpackBundle(bytes), trusted);
  assert.ok(signature.ok, entry.bundleUrl);
  assert.deepEqual(hashes, [], entry.bundleUrl);
  assert.equal(manifest.id, entry.courseId);
  assert.equal(manifest.version, entry.version);
  // Allow draft edits without requiring access to the platform signing key.
  if (process.argv.includes('--release')) {
    assert.deepEqual(manifest, sourceManifest(join(root, 'courses', entry.dir)), entry.dir);
  }
}

for (const dir of dirs) {
  const folder = join(root, 'courses', dir);
  const source = sourceManifest(folder);
  assert.deepEqual(validateManifest(source), [], dir);
  const ids = new Set<string>();
  for (const path of manifestLessons(source)) {
    const lesson = parseLesson(path, readFileSync(join(folder, path), 'utf8'));
    assert.deepEqual(lesson.problems.filter(p => p.level === 'error'), [], path);
    for (const w of lesson.widgets) {
      const where = dir + '/' + path + '#' + w.id;
      assert.ok(!ids.has(w.id), 'Duplicate progress ID ' + where);
      ids.add(w.id);
      assert.deepEqual(validateWidget(w), [], where);
      const { audio, images } = widgetAssets(w);
      for (const asset of [...audio, ...images]) assert.ok(source.contentHashes[asset], where + ' missing ' + asset);
      if (w.type === 'hotspot' && (w.answer as { kind?: string })?.kind === 'label') {
        assert.notEqual(w.showLabels, 'always', where + ' reveals the answer');
      }
      // Text grading folds case, so e.g. PP and pp alone cannot be distinct choices.
      if (w.type === 'table-input' && w.mode === 'choose' && Array.isArray(w.cells) && Array.isArray(w.options)) {
        for (const cell of w.cells.flat()) {
          if (cell?.answer === undefined) continue;
          assert.equal(w.options.filter(option => checkTableCell(cell, option)).length, 1, where);
        }
      }
    }
  }
}
console.log('Validated ' + dirs.size + ' courses and verified ' + catalog.length + ' signed bundles.');
