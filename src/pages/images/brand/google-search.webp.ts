import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Google search results screenshot supplied by Ahmed 23 Dec 2026, cropped to
// the Facebook and Instagram ahmed.tech.eg results, WebP, base64 text.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/brand-google-search.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
