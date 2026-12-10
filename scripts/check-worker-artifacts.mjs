import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';

const fixtureMarkers = [
  'foundation-worker-fixture-secret-only',
  'fixture-only-credentials-for-unit-tests',
  'foundation-fixture@example.test',
  'id:"test-utils"',
  'id: "test-utils"'
];

function outputPath(config, value, label) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`Missing ${label} in ${config}`);
  }
  const output = resolve(dirname(config), value);
  const location = relative(process.cwd(), output);
  if (!location || isAbsolute(location) || location === '..' || location.startsWith(`..${sep}`)) {
    throw new Error(`${label} must resolve inside the workspace`);
  }
  return output;
}

const redirect = '.wrangler/deploy/config.json';
const config = outputPath(redirect, JSON.parse(readFileSync(redirect, 'utf8')).configPath, 'build config');
const { main, assets } = JSON.parse(readFileSync(config, 'utf8'));
const workerEntry = outputPath(config, main, 'Worker entry');
const assetsRoot = outputPath(config, assets?.directory, 'assets directory');
if (!statSync(workerEntry).isFile()) throw new Error('Missing built Worker entry');

const inspected = new Set();
for (const root of new Set([dirname(workerEntry), assetsRoot])) {
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    const path = join(entry.parentPath, entry.name);
    if (/^(\.env|\.dev\.vars)(\.|$)/.test(entry.name) || entry.name === 'fixtures') {
      throw new Error(`Unexpected environment or fixture path in build: ${path}`);
    }
    if (!entry.isFile() || !/\.(?:[cm]?js|json|map|html)$/.test(entry.name)) continue;
    if (inspected.has(path)) continue;

    const contents = readFileSync(path, 'utf8');
    if (fixtureMarkers.some((marker) => contents.includes(marker))) {
      throw new Error(`Fixture marker in build: ${path}`);
    }
    if (path.startsWith(`${assetsRoot}${sep}`) && contents.includes('BETTER_AUTH_SECRET')) {
      throw new Error(`Private authentication reference in client assets: ${path}`);
    }
    inspected.add(path);
  }
}

console.log(`Checked ${inspected.size} Worker and client build files for fixture and private environment markers.`);
