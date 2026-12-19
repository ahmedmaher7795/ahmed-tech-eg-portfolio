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
  // Only publish absolute SEO/social URLs for a confirmed HTTPS production origin.
  // This intentionally ignores localhost and malformed values from local builds.
  url: (() => {
    const configured = import.meta.env.PUBLIC_SITE_URL?.trim();
    if (!configured) return undefined;
    try {
      const parsed = new URL(configured);
      if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return undefined;
      const hostname = parsed.hostname.toLowerCase().replace(/\.$/, '');
      if (hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '0.0.0.0' || /^127(?:\.\d{1,3}){3}$/.test(hostname) || hostname === '[::1]') return undefined;
      return parsed.origin;
    } catch {
      return undefined;
    }
  })(),
} as const;
