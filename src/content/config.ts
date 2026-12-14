import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '核心专题',
      '设备指南',
      '客户端教程',
      '套餐消费',
      '网络知识',
      '故障排查',
      '风险专题',
    ]),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    summary: z.string(),
    keyTakeaway: z.string(),
    coverTheme: z.enum(['sky-ring', 'blue-arch', 'gold-line', 'network-grid', 'device-3d', 'shield']).default('sky-ring'),
    keywords: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    targetChars: z.number().default(3000),
    featured: z.boolean().default(false),
  }),
});

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    brandId: z.string(),
    brandName: z.string(),
    rank: z.number(),
    description: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    summary: z.string(),
    keyTakeaway: z.string(),
    keywords: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    targetChars: z.number().default(4000),
  }),
});

export const collections = { guides, reviews };
