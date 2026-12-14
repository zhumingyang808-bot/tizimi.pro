import fs from 'node:fs';
import path from 'node:path';

const GUIDES_DIR = path.resolve('src/content/guides');
const REVIEWS_DIR = path.resolve('src/content/reviews');
const REPORTS_DIR = path.resolve('reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const fmText = match[1];
  const body = match[2];
  const titleMatch = fmText.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  const targetMatch = fmText.match(/^targetChars:\s*(\d+)\s*$/m);
  const catMatch = fmText.match(/^category:\s*["']?(.+?)["']?\s*$/m);
  return {
    meta: {
      title: titleMatch ? titleMatch[1] : '',
      targetChars: targetMatch ? Number(targetMatch[1]) : 3000,
      category: catMatch ? catMatch[1] : '深度评测',
    },
    body,
  };
}

function countEffectiveChineseChars(markdownBody) {
  let text = markdownBody;
  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, ' ');
  // Remove inline code
  text = text.replace(/`[^`]*`/g, ' ');
  // Remove HTML tags
  text = text.replace(/<[^>]+>/g, ' ');
  // Remove URLs
  text = text.replace(/https?:\/\/[^\s)>\]]+/g, ' ');
  // Count CJK Unified Ideographs
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function scanDir(dir, prefix) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((file) => {
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { meta, body } = parseFrontmatter(raw);
      const chars = countEffectiveChineseChars(body);
      const target = meta.targetChars || 3000;
      const pct = ((chars / target) * 100).toFixed(1);
      return {
        filePath: `${prefix}/${file}`,
        title: meta.title || file,
        category: meta.category,
        chars,
        target,
        pct,
      };
    });
}

const rows = [...scanDir(GUIDES_DIR, 'src/content/guides'), ...scanDir(REVIEWS_DIR, 'src/content/reviews')];
const totalChars = rows.reduce((s, r) => s + r.chars, 0);
const totalTarget = rows.reduce((s, r) => s + r.target, 0);

const csvLines = [
  'filePath,category,title,effectiveChineseChars,targetChars,completionPct',
  ...rows.map(
    (r) => `"${r.filePath}","${r.category}","${r.title.replace(/"/g, '""')}",${r.chars},${r.target},${r.pct}%`
  ),
];
fs.writeFileSync(path.join(REPORTS_DIR, 'article-progress.csv'), '\uFEFF' + csvLines.join('\n'), 'utf8');

console.log(`[audit:content] Articles: ${rows.length}/38 | Total Effective CJK Chars: ${totalChars} / ${totalTarget}`);
for (const r of rows) {
  console.log(`  - ${r.filePath}: ${r.chars} / ${r.target} (${r.pct}%) | ${r.title}`);
}
