import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const issuesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/issues' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    category: z.enum(['local', 'state']),
    statusBadge: z.string(),
    pubDate: z.coerce.date(),
    dateModified: z.coerce.date(),
    authorName: z.string().default('VoteDanbury Editorial Team'),
    authorJobTitle: z.string().default('Local Policy & Civic Research'),
    directAnswer: z.string(),
    keyTakeaways: z.array(z.string()),
    stats: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
        source: z.string(),
        year: z.string(),
      })
    ),
    prosTitle: z.string().optional(),
    prosArguments: z.array(z.string()),
    consTitle: z.string().optional(),
    consArguments: z.array(z.string()),
    democraticAppraisal: z.string(),
    about: z
      .array(
        z.object({
          name: z.string(),
          sameAs: z.string().url(),
        })
      )
      .optional(),
    citations: z.array(
      z.object({
        label: z.string(),
        institution: z.string(),
        year: z.string(),
        url: z.string().url(),
      })
    ),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
    order: z.number().default(1),
  }),
});

export const collections = {
  issues: issuesCollection,
};
