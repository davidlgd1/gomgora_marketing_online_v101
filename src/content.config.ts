import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { topics, artwork } from './data/blog';
import { serviceKeys } from './data/services';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    published: z.boolean().default(false),
    description: z.string().min(1),
    lead: z.string().min(1).optional(),
    workshop: z.enum(['maps', 'opening', 'orders', 'calendar', 'video']).optional(),
    social: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      image: z.string().regex(/^\/og\/blog\/[a-z0-9-]+\.png$/),
      alt: z.string().min(1),
    }).optional(),
    order: z.number().int().positive(),
    service: z.enum([serviceKeys[0], ...serviceKeys.slice(1)]).optional(),
    topics: z.array(z.enum(topics)).min(1),
    art: z.enum(artwork),
    featured: z.boolean().default(false),
    sources: z.array(z.object({ text: z.string(), url: z.string().url().startsWith('https://') })).default([]),
  }),
});

export const collections = { blog };
