import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve(process.argv[2] || 'dist-prod');
const SHOTS_DIR = path.resolve('reports/screenshots');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function startStaticServer(root, port = 4399) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(root, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        const html404 = path.join(root, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.existsSync(html404) ? fs.readFileSync(html404) : '404 Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      const actualPort = typeof addr === 'object' && addr ? addr.port : port;
      resolve({ server, baseUrl: `http://127.0.0.1:${actualPort}` });
    });
  });
}

async function run() {
  const { server, baseUrl } = await startStaticServer(DIST_DIR, 4399);
  const consoleErrors = [];
  const pageErrors = [];
  const viewportResults = [];

  let browser;
  try {
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      browser = await chromium.launch({ channel: 'msedge', headless: true });
    }

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    // 1. Check 404 before attaching console error listener (Chromium logs 404 resource as console error)
    const res404 = await page.goto(`${baseUrl}/nonexistent-path-check-xyz/`, { waitUntil: 'networkidle' });
    const status404 = res404?.status();

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push({ url: page.url(), text: msg.text() });
    });
    page.on('pageerror', (err) => {
      pageErrors.push({ url: page.url(), text: String(err) });
    });

    // 2. Homepage desktop & full & section captures
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(SHOTS_DIR, 'home-desktop-top.png') });
    await page.screenshot({ path: path.join(SHOTS_DIR, 'home-desktop-full.png'), fullPage: true });
    await page.locator('.spotlight-card').screenshot({ path: path.join(SHOTS_DIR, 'spotlight-kuaili.png') });
    await page.locator('.ranking-list').screenshot({ path: path.join(SHOTS_DIR, 'ranking-home.png') });
    await page.locator('.featured-magazine-grid').screenshot({ path: path.join(SHOTS_DIR, 'featured-6-cards.png') });
    await page.locator('.device-grid').screenshot({ path: path.join(SHOTS_DIR, 'devices-section.png') });
    await page.locator('.site-footer').screenshot({ path: path.join(SHOTS_DIR, 'footer-dark.png') });

    // Verify DOM Top 6 ranking order on Homepage
    const domTop6 = await page.locator('.ranking-row .rk-name').allInnerTexts();
    const expectedTop6 = ['快狸', '极连云', '光年梯', '大佬云', '光速云', '暮光加速'];
    const domOrderOk = expectedTop6.every((n, i) => domTop6[i]?.includes(n));

    // 3. Search Modal + Pagefind Chinese Search
    await page.click('#open-search-btn');
    await page.fill('#modal-search-input', '快狸');
    await page.waitForTimeout(700);
    const searchResultCount = await page.locator('#modal-search-results .pf-result-item').count();
    await page.screenshot({ path: path.join(SHOTS_DIR, 'search-modal-open.png') });
    await page.click('#close-search-btn');

    // 4. Key pages screenshots
    const shots = [
      { url: '/tuijian/', file: 'ranking-tuijian.png' },
      { url: '/brands/kuaili/', file: 'brand-kuaili.png' },
      { url: '/reviews/kuaili-review/', file: 'review-kuaili.png' },
      { url: '/reviews/guangnianti-review/', file: 'review-guangnianti.png' },
      { url: '/reviews/guangsuyun-review/', file: 'review-guangsuyun.png' },
      { url: '/compare/', file: 'compare-center.png' },
      { url: '/clients/', file: 'clients-center.png' },
      { url: '/knowledge/', file: 'knowledge-center.png' },
      { url: '/troubleshooting/', file: 'troubleshooting-center.png' },
      { url: '/guides/2026-2027-tizi-buying-guide/', file: 'article-detail.png' },
      { url: '/tools/', file: 'tools-center.png' },
    ];
    for (const s of shots) {
      await page.goto(`${baseUrl}${s.url}`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(SHOTS_DIR, s.file) });
    }

    // 5. Tools boundary tests on /tools/
    await page.goto(`${baseUrl}/tools/`, { waitUntil: 'networkidle' });
    await page.fill('#t1-m', '-5');
    await page.fill('#t3-mult', '0');
    await page.fill('#t4-cap', '');
    await page.waitForTimeout(150);
    const toolsText = await page.locator('#tools-stack, main').innerText();
    const hasNaNOrInf = toolsText.includes('NaN') || toolsText.includes('Infinity');

    // Reset tools back to valid
    await page.click('#t1-reset');
    await page.click('#t3-reset');
    await page.click('#t4-reset');

    // Exact calculation assertions (Section 11)
    await page.fill('#t1-m', '20');
    await page.fill('#t1-y', '109');
    await page.fill('#t3-gb', '120');
    await page.fill('#t3-mult', '2');
    await page.fill('#t4-price', '20');
    await page.fill('#t4-cap', '120');
    await page.fill('#t6-mbps', '100');
    await page.waitForTimeout(150);

    const t1Text = await page.locator('#t1-out').innerText();
    const t3Text = await page.locator('#t3-out').innerText();
    const t4Text = await page.locator('#t4-out').innerText();
    const t6Text = await page.locator('#t6-out').innerText();
    const mathAssertions = {
      annual109Avg908: t1Text.includes('9.08'),
      monthly20x12_240: t1Text.includes('240'),
      mult120by2_60: t3Text.includes('60'),
      cpg20div120_0167: t4Text.includes('0.167'),
      bw100Mbps_125: t6Text.includes('12.50') || t6Text.includes('12.5'),
    };
    const mathPass = Object.values(mathAssertions).every(Boolean);

    // 6. 12 Viewports overflow check on homepage
    const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1366, 1440, 1920];
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 844 });
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      const metrics = await page.evaluate(() => {
        const vw = window.innerWidth;
        const culprits = [];
        for (const el of document.querySelectorAll('*')) {
          const r = el.getBoundingClientRect();
          if (r.right > vw + 1) {
            let clipped = false;
            let p = el.parentElement;
            while (p) {
              const ox = getComputedStyle(p).overflowX;
              if (ox === 'hidden' || ox === 'clip') { clipped = true; break; }
              p = p.parentElement;
            }
            if (!clipped) {
              culprits.push(`${el.tagName}.${String(el.className).replace(/\s+/g, '.')} (${Math.round(r.right)}>${vw})`);
              if (culprits.length >= 8) break;
            }
          }
        }
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: vw,
          culprits,
        };
      });
      viewportResults.push({ width: w, overflow: metrics.scrollWidth > metrics.innerWidth, ...metrics });
      if (w === 390) {
        await page.screenshot({ path: path.join(SHOTS_DIR, 'home-mobile-390.png') });
        await page.click('#mobile-menu-open');
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(SHOTS_DIR, 'mobile-menu-open.png') });
        await page.click('#mobile-menu-close');
      }
      if (w === 320) {
        await page.screenshot({ path: path.join(SHOTS_DIR, 'home-mobile-320.png') });
      }
    }

    const summary = {
      status404,
      domOrderOk,
      domTop6: domTop6.slice(0, 6),
      searchResultCount,
      hasNaNOrInf,
      mathAssertions,
      mathPass,
      consoleErrorsCount: consoleErrors.length,
      consoleErrors,
      pageErrorsCount: pageErrors.length,
      pageErrors,
      overflowViewports: viewportResults.filter((v) => v.overflow),
      viewportResults,
    };

    fs.writeFileSync(path.resolve('reports/browser-test.json'), JSON.stringify(summary, null, 2), 'utf8');
    console.log('[test:browser] 404 Status:', status404);
    console.log('[test:browser] DOM Top 6 Order:', domOrderOk ? 'PASS' : 'FAIL', domTop6.slice(0, 6).join(' -> '));
    console.log('[test:browser] Pagefind "快狸" results:', searchResultCount);
    console.log('[test:browser] Tools NaN/Infinity check:', hasNaNOrInf ? 'FAIL' : 'PASS');
    console.log('[test:browser] Tools Exact Math check:', mathPass ? 'PASS' : 'FAIL', JSON.stringify(mathAssertions));
    console.log('[test:browser] Console errors:', consoleErrors.length, '| Page errors:', pageErrors.length);
    console.log('[test:browser] Overflow viewports:', summary.overflowViewports.length);

    if (status404 !== 404 || !domOrderOk || hasNaNOrInf || !mathPass || consoleErrors.length > 0 || pageErrors.length > 0 || summary.overflowViewports.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
