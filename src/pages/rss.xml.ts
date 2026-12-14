import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');
  const reviews = await getCollection('reviews');

  const items = [
    ...guides.map((g) => ({
      title: g.data.title,
      pubDate: new Date(g.data.publishedAt),
      description: g.data.description,
      link: `/guides/${g.slug}/`,
    })),
    ...reviews.map((r) => ({
      title: r.data.title,
      pubDate: new Date(r.data.publishedAt),
      description: r.data.description,
      link: `/reviews/${r.slug}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: '梯子迷 - 梯子推荐、机场评测与网络知识',
    description: '梯子迷（tizimi.pro）最新原创梯子选购指南、品牌评测、客户端教程与网络科普订阅源。',
    site: context.site || 'https://tizimi.pro',
    items,
    customData: '<language>zh-cn</language>',
  });
}
