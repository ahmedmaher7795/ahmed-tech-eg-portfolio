import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Branded 1200x630 Open Graph image stored as base64 text because the
// GitHub connector snapshot push accepts UTF-8 files only.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/og-image.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=2592000' } });
