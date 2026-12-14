import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const modeArg = args.find((a) => a.startsWith('--mode='))?.split('=')[1] || 'preview';
const isProd = modeArg === 'prod';
const outDir = isProd ? 'dist-prod' : 'dist';

const env = {
  ...process.env,
  PUBLIC_INDEXABLE: isProd ? 'true' : 'false',
  ASTRO_OUT_DIR: outDir,
  ASTRO_TELEMETRY_DISABLED: '1',
};

console.log(`\n[tizimi.pro] Building in ${isProd ? 'PRODUCTION' : 'PREVIEW'} mode -> ${outDir}/ (PUBLIC_INDEXABLE=${env.PUBLIC_INDEXABLE})`);

// 1. Clean output directory
fs.rmSync(path.resolve(outDir), { recursive: true, force: true });

// 2. Run astro build
const astroBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const buildRes = spawnSync(astroBin, ['astro', 'build'], {
  stdio: 'inherit',
  env,
  shell: process.platform === 'win32',
});

if (buildRes.status !== 0) {
  console.error('[tizimi.pro] Astro build failed.');
  process.exit(buildRes.status ?? 1);
}

// 3. Generate Pagefind search index
const pagefindRes = spawnSync(
  astroBin,
  ['pagefind', '--site', outDir, '--output-subdir', 'pagefind'],
  {
    stdio: 'inherit',
    env,
    shell: process.platform === 'win32',
  }
);

if (pagefindRes.status !== 0) {
  console.error('[tizimi.pro] Pagefind indexing failed.');
  process.exit(pagefindRes.status ?? 1);
}

console.log(`[tizimi.pro] Build and Pagefind indexing complete -> ${outDir}/`);
