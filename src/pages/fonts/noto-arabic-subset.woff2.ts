import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Subsetted Noto Sans Arabic variable font (wght 400-800, Arabic+Latin
// ranges), base64 text for the UTF-8-only GitHub connector snapshot push.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/fonts/noto-arabic.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public, max-age=31536000, immutable' } });
