import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// n8n workflow screenshot (Ahmed's own, cropped + WebP) stored as base64
// text because the GitHub connector snapshot push accepts UTF-8 only.
// To replace: drop a new screenshot, re-crop/convert, update src/data/n8n-form-gmail-sheets.txt.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/n8n-form-gmail-sheets.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
