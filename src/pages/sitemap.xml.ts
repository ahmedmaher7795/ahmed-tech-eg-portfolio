import type { APIRoute } from 'astro';
import { portfolioProjects } from '../data/projects';
import { site } from '../data/site';

// Static sitemap covering every public route in both locales, with
// hreflang alternates so search engines pair the EN/AR versions.
const staticPaths = ['/', '/projects/', '/duda-projects/', '/services/', '/about/', '/contact/', '/privacy/', '/duda-developer/', '/wordpress-maintenance/', '/bilingual-rtl-websites/', '/technical-seo/', '/brand/'];
const projectPaths = portfolioProjects.map((project) => `/projects/${project.slug}/`);
const paths = [...staticPaths, ...projectPaths];

const origin = site.url ?? 'https://ahmed-tech-eg-portfolio.pages.dev';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const urls = paths
    .flatMap((path) =>
      (['en', 'ar'] as const).map((locale) => {
        const loc = `${origin}/${locale}${path}`;
        const alternates = (['en', 'ar'] as const)
          .map(
            (alt) =>
              `    <xhtml:link rel="alternate" hreflang="${alt}" href="${escapeXml(`${origin}/${alt}${path}`)}"/>`,
          )
          .concat(
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${origin}/en${path}`)}"/>`,
          )
          .join('\n');
        return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${alternates}\n  </url>`;
      }),
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
