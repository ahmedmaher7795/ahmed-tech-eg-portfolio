export const site = {
  brand: 'AHMED.TECH.EG',
  owner: 'Ahmed Maher',
  slogan: {
    en: 'Websites That Drive Growth.',
    ar: 'مواقع تصنع نمو أعمالك.',
  },
  email: 'ahmedmaher88103@gmail.com',
  whatsapp: 'https://api.whatsapp.com/send?phone=201066050658',
  social: {
    linkedin: 'https://www.linkedin.com/in/ahmed-maher7/',
    github: 'https://github.com/ahmedmaher7795',
    tiktok: 'https://www.tiktok.com/@ahmed.tech.eg',
    instagram: 'https://www.instagram.com/ahmed.tech.eg/',
    facebook: 'https://www.facebook.com/people/AhmedTecheg/61588415188260/',
  },
  // Absolute SEO/social URLs use the confirmed HTTPS production origin.
  // PUBLIC_SITE_URL overrides it (e.g. a future custom domain); localhost
  // and malformed values fall back to the production origin.
  url: (() => {
    const fallback = 'https://ahmed-tech-eg-portfolio.pages.dev';
    const configured = import.meta.env.PUBLIC_SITE_URL?.trim();
    if (!configured) return fallback;
    try {
      const parsed = new URL(configured);
      if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return fallback;
      const hostname = parsed.hostname.toLowerCase().replace(/\.$/, '');
      if (hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '0.0.0.0' || /^127(?:\.\d{1,3}){3}$/.test(hostname) || hostname === '[::1]') return fallback;
      return parsed.origin;
    } catch {
      return fallback;
    }
  })(),
} as const;
