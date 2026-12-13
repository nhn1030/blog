
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
  }),

  schema: z.object({
    // Document Identity
    docId: z.string(),
    title: z.string(),
    description: z.string(),

    // Publication
    pubDate: z.date(),
    updatedDate: z.date().optional(),

    // Classification
    category: z.enum([
      'INF',
      'SYS',
      'NET',
      'AIO',
      'LAB',
    ]),

    documentType: z.enum([
      'research',
      'laboratory',
      'architecture',
    ]).optional(),

    // Document Version
    revision: z.string().default('1.0'),
    verification: z.array(
        z.object({
            type: z.enum([
            'verified',
            'documented',
            'analyzed',
            'proposed',
            ]),
            description: z.string(),
        })
        ).default([]),

    // Additional Metadata
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
