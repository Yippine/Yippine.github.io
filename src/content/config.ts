import { defineCollection, z } from 'astro:content';

const fos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    author: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
  }),
});
export const collections = { fos };
