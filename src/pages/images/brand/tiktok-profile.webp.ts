import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// Real TikTok profile screenshot @ahmed.tech.eg captured 23 Dec 2026,
// cropped to profile header + video grid (sidebar and action buttons
// excluded), WebP, stored as base64 text for UTF-8 snapshot push.
export const GET: APIRoute = () => new Response(Buffer.from(readFileSync(join(process.cwd(), 'src/data/brand-tiktok-profile.txt'), 'utf8'), 'base64'), { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=2592000' } });
