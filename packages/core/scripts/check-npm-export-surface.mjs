#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const coreRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const indexJs = readFileSync(join(coreRoot, 'dist/index.js'), 'utf8');
const indexDts = readFileSync(join(coreRoot, 'dist/index.d.ts'), 'utf8');
const requiredRuntime = ['resolvePlaceMounts', 'resolvePlaceMount', 'placeMountFromJson', 'placeMountToJson'];
const requiredTypes = ['TwinfilePlaceMount', 'PlaceMount'];

const missingRuntime = requiredRuntime.filter((name) => !indexJs.includes(name));
const missingTypes = requiredTypes.filter((name) => !indexDts.includes(name));
const missing = [...missingRuntime, ...missingTypes];
if (missing.length > 0) {
  console.error(
    `check-npm-export-surface: dist/index.js missing exports: ${missing.join(', ')} (rebuild before publish)`,
  );
  process.exit(1);
}

const trailmarkInstalled = existsSync(
  join(coreRoot, 'node_modules/@local-hosting/trailmark/package.json'),
);
if (!trailmarkInstalled) {
  console.error('check-npm-export-surface: install @local-hosting/trailmark (GitHub Packages)');
  process.exit(1);
}

console.log('check-npm-export-surface ok');