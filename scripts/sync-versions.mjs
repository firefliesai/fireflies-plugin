import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const pluginManifestPaths = ['.claude-plugin/plugin.json', '.cursor-plugin/plugin.json', '.codex-plugin/plugin.json'];

const readJson = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));

const { version } = readJson('package.json');

pluginManifestPaths.forEach((path) => {
  const manifest = { ...readJson(path), version };

  writeFileSync(join(root, path), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`${path}: ${version}`);
});
