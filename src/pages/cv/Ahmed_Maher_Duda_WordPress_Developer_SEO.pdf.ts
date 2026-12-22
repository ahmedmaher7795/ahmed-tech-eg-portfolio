import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// CV PDF embedded as base64 text (src/data/cv-duda-pdf.txt) because the GitHub
// connector snapshot push only accepts UTF-8 files. The Web Developer and
// Duda CV files supplied 21 Dec 2026 are byte-identical; both endpoints
// serve this copy until a distinct Duda CV is provided.
export const GET: APIRoute = () => {
  const base64 = readFileSync(join(process.cwd(), 'src/data/cv-duda-pdf.txt'), 'utf8');
  return new Response(Buffer.from(base64, 'base64'), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Ahmed_Maher_Duda_WordPress_Developer_SEO.pdf"',
    },
  });
};
