import { defineCollection, z } from 'astro:content';

const schema = z.object({
  title: z.string(),
  order: z.number(),
  author: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
});
export const collections = {
  fos: defineCollection({ type: 'content', schema }),
  'fos-en': defineCollection({ type: 'content', schema }),
  cards: defineCollection({ type: 'content', schema: z.object({ title: z.string() }) }),
  'cards-en': defineCollection({ type: 'content', schema: z.object({ title: z.string() }) }),
};
