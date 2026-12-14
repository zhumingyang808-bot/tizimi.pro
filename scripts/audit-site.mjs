import fs from 'node:fs';
import path from 'node:path';

const targetDir = process.argv[2] || 'dist-prod';
const ROOT = path.resolve(targetDir);
const REPORTS_DIR = path.resolve('reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

if (!fs.existsSync(ROOT)) {
  console.error(`[audit:site] Output directory not found: ${ROOT}`);
  process.exit(1);
}

const FORBIDDEN_FRONTEND_PHRASES = [
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  '榜单顺序为商业合作排序，非实测排名',
];

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkHtml(ROOT);
const titles = new Map();
const descriptions = new Map();
const indexableUrls = new Set();
const allRoutes = new Set();
const brokenLinks = [];
const h1Issues = [];
const canonicalIssues = [];
const jsonLdIssues = [];
const forbiddenHits = [];
const missingAssets = [];

function fileToUrlPath(filePath) {
  let rel = path.relative(ROOT, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

for (const f of htmlFiles) {
  allRoutes.add(fileToUrlPath(f));
}

for (const file of htmlFiles) {
  const urlPath = fileToUrlPath(file);
  const html = fs.readFileSync(file, 'utf8');

  // Robots meta
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  const robots = robotsMatch ? robotsMatch[1] : '';
  const isIndexable = robots.includes('index') && !robots.includes('noindex');
  if (isIndexable && urlPath !== '/404.html') {
    indexableUrls.add(urlPath);
  }

  // Title & Description uniqueness (skip 404)
  if (urlPath !== '/404.html') {
    const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = tMatch ? tMatch[1].trim() : '';
    if (!title) {
      titles.set(`__EMPTY_${urlPath}`, [urlPath]);
    } else {
      titles.set(title, [...(titles.get(title) || []), urlPath]);
    }

    const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = dMatch ? dMatch[1].trim() : '';
    if (desc) {
      descriptions.set(desc, [...(descriptions.get(desc) || []), urlPath]);
    }
  }

  // Unique H1 check
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    h1Issues.push({ urlPath, count: h1Matches.length });
  }

  // Canonical check
  const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canMatch || !canMatch[1].startsWith('https://tizimi.pro/')) {
    canonicalIssues.push({ urlPath, canonical: canMatch ? canMatch[1] : null });
  }

  // JSON-LD check
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      jsonLdIssues.push({ urlPath, error: String(err) });
    }
  }

  // Forbidden phrases check
  for (const phrase of FORBIDDEN_FRONTEND_PHRASES) {
    if (html.includes(phrase)) {
      forbiddenHits.push({ urlPath, phrase });
    }
  }

  // Internal link & image asset check
  const hrefMatches = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)/gi)];
  for (const m of hrefMatches) {
    const ref = m[1];
    if (ref.startsWith('//') || ref.startsWith('/pagefind') || ref.includes('${')) continue;
    const candidateFile = path.join(ROOT, ref.replace(/^\//, ''));
    const candidateIndex = path.join(ROOT, ref.replace(/^\//, ''), 'index.html');
    if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
      if (ref.match(/\.(png|webp|svg|ico|jpg|css|js|xml)$/i)) {
        missingAssets.push({ urlPath, ref });
      } else {
        brokenLinks.push({ urlPath, ref });
      }
    }
  }
}

// Sitemap bidirectional diff (only in dist-prod where sitemap-index.xml exists)
const sitemapIndex = path.join(ROOT, 'sitemap-index.xml');
const sitemapUrls = new Set();
let sitemapParsed = false;
if (fs.existsSync(sitemapIndex)) {
  sitemapParsed = true;
  const idxXml = fs.readFileSync(sitemapIndex, 'utf8');
  const locs = [...idxXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    const subPath = new URL(loc).pathname.replace(/^\//, '');
    const subFile = path.join(ROOT, subPath);
    if (fs.existsSync(subFile)) {
      const subXml = fs.readFileSync(subFile, 'utf8');
      for (const u of [...subXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])) {
        sitemapUrls.add(new URL(u).pathname);
      }
    }
  }
}

const inIndexableNotSitemap = [...indexableUrls].filter((u) => !sitemapUrls.has(u));
const inSitemapNotIndexable = [...sitemapUrls].filter((u) => !indexableUrls.has(u));

const duplicateTitles = [...titles.entries()].filter(([, urls]) => urls.length > 1);
const duplicateDescriptions = [...descriptions.entries()].filter(([, urls]) => urls.length > 1);

const pagefindExists = fs.existsSync(path.join(ROOT, 'pagefind', 'pagefind.js'));
const robotsTxtPath = path.join(ROOT, 'robots.txt');
const robotsTxt = fs.existsSync(robotsTxtPath) ? fs.readFileSync(robotsTxtPath, 'utf8') : '';

const report = {
  targetDir,
  htmlTotal: htmlFiles.length,
  indexableTotal: indexableUrls.size,
  sitemapParsed,
  sitemapTotal: sitemapUrls.size,
  inIndexableNotSitemap,
  inSitemapNotIndexable,
  duplicateTitlesCount: duplicateTitles.length,
  duplicateTitles,
  duplicateDescriptionsCount: duplicateDescriptions.length,
  duplicateDescriptions,
  h1IssuesCount: h1Issues.length,
  h1Issues,
  canonicalIssuesCount: canonicalIssues.length,
  jsonLdIssuesCount: jsonLdIssues.length,
  brokenLinksCount: brokenLinks.length,
  brokenLinks: brokenLinks.slice(0, 20),
  missingAssetsCount: missingAssets.length,
  missingAssets: missingAssets.slice(0, 20),
  forbiddenHits,
  pagefindExists,
  robotsTxt: robotsTxt.trim(),
};

fs.writeFileSync(path.join(REPORTS_DIR, 'site-audit.json'), JSON.stringify(report, null, 2), 'utf8');

console.log(`[audit:site] (${targetDir}) HTML: ${report.htmlTotal}, Indexable: ${report.indexableTotal}, Sitemap: ${report.sitemapTotal}`);
console.log(`  - Sitemap diff: +${inIndexableNotSitemap.length} / -${inSitemapNotIndexable.length}`);
console.log(`  - Dup Titles: ${report.duplicateTitlesCount}, Dup Descs: ${report.duplicateDescriptionsCount}, H1 Issues: ${report.h1IssuesCount}`);
console.log(`  - Broken Links: ${report.brokenLinksCount}, Missing Assets: ${report.missingAssetsCount}, JSON-LD Errors: ${report.jsonLdIssuesCount}`);
console.log(`  - Forbidden Phrases: ${report.forbiddenHits.length}, Pagefind Ready: ${report.pagefindExists}`);

if (
  report.brokenLinksCount > 0 ||
  report.missingAssetsCount > 0 ||
  report.h1IssuesCount > 0 ||
  report.canonicalIssuesCount > 0 ||
  report.jsonLdIssuesCount > 0 ||
  report.forbiddenHits.length > 0 ||
  report.duplicateTitlesCount > 0 ||
  (targetDir === 'dist-prod' && (inIndexableNotSitemap.length > 0 || inSitemapNotIndexable.length > 0))
) {
  console.error('[audit:site] Audit found issues. Check reports/site-audit.json.');
  process.exit(1);
}
