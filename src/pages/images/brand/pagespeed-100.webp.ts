import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// PageSpeed desktop 100/100/100/100 screenshot (Ahmed's own portfolio,
// cropped + WebP) stored as base64 text because the GitHub connector
// snapshot push accepts UTF-8 only.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/brand-pagespeed-100.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
