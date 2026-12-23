import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Real platform screenshot supplied by Ahmed 23 Dec 2026, cropped to remove
// owner controls, WebP, stored as base64 text for UTF-8 snapshot push.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/brand-linkedin-activity.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
