import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Primary logo as WebP (from public/brand/primary-logo.png, kept as
// fallback) stored as base64 text: connector push accepts UTF-8 only.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/primary-logo.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
