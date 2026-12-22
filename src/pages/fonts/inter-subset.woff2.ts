import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Subsetted Inter variable font (wght 400-800, Latin ranges) stored as
// base64 text because the GitHub connector snapshot push accepts UTF-8 only.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/fonts/inter.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public, max-age=31536000, immutable' } });
