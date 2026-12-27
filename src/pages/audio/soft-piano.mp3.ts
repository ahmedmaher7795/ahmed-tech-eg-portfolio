import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Background piano embedded as base64 text (src/data/soft-piano.txt) because
// the GitHub connector snapshot push only accepts UTF-8 files. The audio
// element uses preload="none", so this is fetched only after the visitor's
// first interaction or an explicit press of the navbar music button.
export const GET: APIRoute = () => {
  const base64 = readFileSync(join(process.cwd(), 'src/data/soft-piano.txt'), 'utf8');
  return new Response(Buffer.from(base64, 'base64'), {
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
