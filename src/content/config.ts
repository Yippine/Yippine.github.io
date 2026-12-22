import { defineCollection, z } from 'astro:content';

const schema = z.object({
  title: z.string(),
  order: z.number(),
  author: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  cards: z.array(z.string()).optional(), // 這篇用到的概念卡 id，列在文章底部（CardRefs）
});
const card = z.object({ title: z.string(), image: z.string().optional() });
export const collections = {
  fos: defineCollection({ type: 'content', schema }),
  'fos-en': defineCollection({ type: 'content', schema }),
  cards: defineCollection({ type: 'content', schema: card }),
  'cards-en': defineCollection({ type: 'content', schema: card }),
};
