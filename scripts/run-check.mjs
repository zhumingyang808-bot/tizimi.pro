import { spawnSync } from 'node:child_process';

const env = {
  ...process.env,
  ASTRO_TELEMETRY_DISABLED: '1',
};
const bin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const opts = { stdio: 'inherit', env, shell: process.platform === 'win32' };

for (const args of [
  ['astro', 'sync'],
  ['astro', 'check'],
  ['tsc', '--noEmit'],
]) {
  const res = spawnSync(bin, args, opts);
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}
