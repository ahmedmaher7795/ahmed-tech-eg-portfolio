import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    // The preserved project records remain the editorial source of truth.
    // Astro reads them directly so a second set of Markdown copies cannot drift.
    base: './Web Development Technologies/MD Projects Files',
    pattern: ['*.md', '!INDEX.md'],
    generateId: ({ entry }) => entry
      .replace(/\\/g, '/')
      .split('/')
      .pop()!
      .replace(/\.md$/i, '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
    retainBody: true,
  }),
  // Source records intentionally have no added frontmatter. Presentation
  // metadata is mapped in src/data/projects.ts without editing the originals.
  schema: z.object({}),
});

export const collections = { projects };
