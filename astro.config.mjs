import { defineConfig } from 'astro/config';

// Production origin is confirmed (Cloudflare Pages). PUBLIC_SITE_URL can
// override it (e.g. a future custom domain) without a code change.
const site = process.env.PUBLIC_SITE_URL?.trim() || 'https://ahmed-tech-eg-portfolio.pages.dev';

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
