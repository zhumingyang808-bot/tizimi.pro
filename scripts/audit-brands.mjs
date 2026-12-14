import fs from 'node:fs';
import path from 'node:path';

const rawBrandsTs = fs.readFileSync(path.resolve('src/data/brands.ts'), 'utf8');
const reportsDir = path.resolve('reports');
fs.mkdirSync(reportsDir, { recursive: true });

// Parse top-level brand blocks cleanly from src/data/brands.ts
const entries = [...rawBrandsTs.matchAll(/\n  \{\s*\n\s*id:\s*'([^']+)'[\s\S]*?\n\s*name:\s*'([^']+)'[\s\S]*?\n\s*slug:\s*'[^']+'\s*,\s*\n\s*rank:\s*(\d+)[\s\S]*?\n\s*featured:\s*(true|false)[\s\S]*?\n\s*registerUrl:\s*'([^']+)'[\s\S]*?\n\s*coupon:\s*(null|'[^']+')/g)];

const expectedTop6 = ['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun', 'guangsuyun', 'muguang'];
const seenIds = new Set();
const seenRanks = new Set();
const errors = [];

if (entries.length !== 30) {
  errors.push(`Expected 30 brands, found ${entries.length}`);
}

const csvLines = ['rank,id,name,featured,coupon,registerUrl,sourceCheck'];
entries.forEach((m, idx) => {
  const [, id, name, rankStr, featured, registerUrl, coupon] = m;
  const rank = Number(rankStr);
  if (seenIds.has(id)) errors.push(`Duplicate brand id: ${id}`);
  if (seenRanks.has(rank)) errors.push(`Duplicate rank: ${rank}`);
  if (rank !== idx + 1) errors.push(`Non-continuous rank for ${id}: expected ${idx + 1}, got ${rank}`);
  seenIds.add(id);
  seenRanks.add(rank);

  if (idx < 6) {
    if (id !== expectedTop6[idx]) {
      errors.push(`Top 6 mismatch at #${idx + 1}: expected ${expectedTop6[idx]}, got ${id}`);
    }
    if (featured !== 'true') {
      errors.push(`Top 6 brand ${id} must have featured: true`);
    }
  } else if (featured === 'true') {
    errors.push(`Non-Top-6 brand ${id} (#${rank}) must not have featured: true`);
  }

  csvLines.push(`${rank},"${id}","${name}",${featured},"${coupon === 'null' ? '' : coupon.replace(/'/g, '')}","${registerUrl}","OK"`);
});

fs.writeFileSync(path.join(reportsDir, 'brand-audit.csv'), '\uFEFF' + csvLines.join('\n'), 'utf8');

if (errors.length > 0) {
  console.error('[audit:brands] FAILED:\n  - ' + errors.join('\n  - '));
  process.exit(1);
}

console.log(`[audit:brands] Verified ${entries.length} brands (Top 6: 快狸 → 极连云 → 光年梯 → 大佬云 → 光速云 → 暮光加速) -> reports/brand-audit.csv`);
