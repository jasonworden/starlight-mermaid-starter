import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // The small label and link above the home page's heading, drawn by src/components/Hero.astro.
        eyebrow: z.object({ label: z.string(), text: z.string(), link: z.string() }).optional(),
        // Two words of the home page's heading for the hero to decorate: one gets a linter's wavy
        // underline, the other the corner marks of the Enlarge icon.
        heroWords: z
          .object({ wavy: z.string().optional(), zoom: z.string().optional() })
          .optional(),
      }),
    }),
  }),
};
