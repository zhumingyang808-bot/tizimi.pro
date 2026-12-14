import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
