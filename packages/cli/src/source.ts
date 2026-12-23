import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import type { Manifest } from '@tome/core';

// SPEC §2.2. A source folder also contains author notes, keys and previous
// builds. Preview must expose exactly the same files that build publishes.
const folders = new Set(['lessons', 'assets', 'i18n', 'widgets']);
export function courseFiles(root: string): string[] {
  function collect(dir: string): string[] {
    return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
      const name = entry.name;
      if (name.startsWith('.') || name === 'node_modules') return [];
      const path = dir ? dir + '/' + name : name;
      if (entry.isDirectory()) return dir || folders.has(name) ? collect(path) : [];
      if (!dir || !entry.isFile() || /\.(course|pem|key)$/i.test(name)) return [];
      if (dir === 'lessons' && !name.endsWith('.md')) return [];
      if (/\.json$/i.test(name) && /"privateKey"\s*:/.test(readFileSync(join(root, path), 'utf8'))) return [];
      return [path];
    });
  }
  return collect('').sort();
}

export function manifestName(root: string) {
  return existsSync(join(root, 'manifest.json.in')) ? 'manifest.json.in' : 'manifest.json';
}

export function sourceManifest(root: string): Manifest {
  const name = manifestName(root);
  let manifest: Manifest;
  try {
    manifest = JSON.parse(readFileSync(join(root, name), 'utf8'));
  } catch (e) {
    throw new Error(`${name} — ${(e as Error).message}`);
  }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) throw new Error(`${name} must contain a JSON object`);
  manifest.contentHashes = Object.fromEntries(courseFiles(root).map((path) =>
    [path, 'sha256:' + createHash('sha256').update(readFileSync(join(root, path))).digest('hex')]));
  return manifest;
}
