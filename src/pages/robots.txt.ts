import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const isProd = import.meta.env.PUBLIC_INDEXABLE === 'true';
  const body = isProd
    ? `User-agent: *\nAllow: /\n\nSitemap: https://tizimi.pro/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
