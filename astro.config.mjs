import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

const brandsSource = fs.readFileSync(path.resolve('./src/data/brands.ts'), 'utf8');
const affiliateUrls = new Set(
  Array.from(brandsSource.matchAll(/registerUrl:\s*['"]([^'"]+)['"]/g), (m) => m[1])
);

function isAffiliateHref(href) {
  if (!href || typeof href !== 'string') return false;
  if (affiliateUrls.has(href)) return true;
  return /aff\.com|aff\.cc|xingdaomeng\.com|\/#\/\?code=|\/#\/register\?code=/i.test(href);
}

function rehypeAffiliateLinks() {
  return (tree) => {
    const visit = (node) => {
      if (node && node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
        if (isAffiliateHref(node.properties.href)) {
          node.properties.target = '_blank';
          node.properties.rel = 'sponsored nofollow noopener noreferrer';
        }
      }
      if (Array.isArray(node?.children)) {
        for (const child of node.children) visit(child);
      }
    };
    visit(tree);
  };
}

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';
const outDir = process.env.ASTRO_OUT_DIR || (isProdIndexable ? 'dist-prod' : 'dist');

// Non-indexable routes excluded from XML sitemap
const EXCLUDED_SITEMAP_PREFIXES = ['/search/', '/404'];
const NON_FEATURED_BRAND_PATHS = new Set([
  '/brands/feimao/',
  '/brands/weifeng/',
  '/brands/edgenova/',
  '/brands/sujie/',
  '/brands/liulianyun/',
  '/brands/xingdaomeng/',
  '/brands/weituyun/',
  '/brands/u1s1/',
  '/brands/ermaoyun/',
  '/brands/shanyue/',
  '/brands/zhuguangyun/',
  '/brands/wuyoulianjie/',
  '/brands/lingmao/',
  '/brands/kuajie/',
  '/brands/feiv/',
  '/brands/tiziyun/',
  '/brands/langwang/',
  '/brands/lingdongyun/',
  '/brands/yinxingren/',
  '/brands/shenxing/',
  '/brands/huanqiuti/',
  '/brands/shandianshu/',
  '/brands/yunjiexian/',
  '/brands/quanqiuyun/',
]);

export default defineConfig({
  site: 'https://tizimi.pro',
  outDir,
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeAffiliateLinks],
  },
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (EXCLUDED_SITEMAP_PREFIXES.some((p) => pathname.startsWith(p))) {
          return false;
        }
        if (NON_FEATURED_BRAND_PATHS.has(pathname)) {
          return false;
        }
        return true;
      },
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PUBLIC_INDEXABLE': JSON.stringify(isProdIndexable ? 'true' : 'false'),
    },
  },
});
