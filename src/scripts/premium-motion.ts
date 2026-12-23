// Premium motion system: GSAP + ScrollTrigger + Lenis.
// Smooth inertial scrolling, scroll-scrubbed choreography (tied to scroll
// position, reverses on the way up), mouse-reactive hero, velocity-reactive
// marquee and a desktop cursor follower. Progressive enhancement only:
// no-JS, touch and prefers-reduced-motion keep fully visible static content.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const root = document.documentElement;
const rtl = root.dir === 'rtl';
const dirSign = rtl ? -1 : 1;

if (!reducedMotion.matches) {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('gsap-motion');

  // ---------- Lenis smooth scroll (desktop / fine pointer only) ----------
  let lenis: Lenis | null = null;
  if (finePointer.matches) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Logo loader owns the first ~1.5s: keep scroll locked until it lands.
    if (root.dataset.loader === 'play') {
      lenis.stop();
      const release = () => {
        if (root.dataset.loader === 'play' || root.dataset.loader === 'revealing') {
          window.setTimeout(release, 120);
          return;
        }
        lenis?.start();
        ScrollTrigger.refresh();
      };
      window.setTimeout(release, 200);
    }

    // In-page anchors glide through Lenis instead of fighting it.
    document.addEventListener('click', (event) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      event.preventDefault();
      history.pushState(null, '', url.hash);
      lenis?.scrollTo(target, { offset: -24, duration: 1.4 });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });

    // Back-to-top rides Lenis too (capture beats its native smooth scroll).
    document.addEventListener('click', (event) => {
      if (!(event.target as HTMLElement).closest('[data-back-to-top]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      lenis?.scrollTo(0, { duration: 1.4 });
    }, true);
  }

  // ---------- Custom cursor follower (desktop only, native cursor stays) ----------
  if (finePointer.matches) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' });
    window.addEventListener('pointermove', (event) => {
      cursor.classList.add('is-visible');
      xTo(event.clientX);
      yTo(event.clientY);
      const interactive = (event.target as HTMLElement).closest('a, button, [role="button"], summary, input, textarea, select, label');
      cursor.classList.toggle('is-hovering', Boolean(interactive));
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  }

  const homepage = document.querySelector<HTMLElement>('main[data-homepage]');

  // ---------- Counters (values stay correct in HTML for no-JS/SEO) ----------
  document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
    const raw = el.textContent?.trim() ?? '';
    const match = raw.match(/^([+]?)(\d+)(\+|%)?$/);
    if (!match) return;
    const [, prefix, digits, suffix = ''] = match;
    const state = { value: 0 };
    gsap.to(state, {
      value: Number(digits),
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => { el.textContent = `${prefix}${Math.round(state.value)}${suffix}`; },
      onComplete: () => { el.textContent = raw; },
    });
  });

  if (homepage) {
    const hero = homepage.querySelector<HTMLElement>('[data-hero-motion]');
    const loaderPlaying = root.dataset.loader === 'play' || root.dataset.loader === 'revealing';
    const introDelay = loaderPlaying ? 0.8 : 0.1;

    // ---------- Hero headline: word-mask reveal (words, never letters,
    // so Arabic shaping stays intact) ----------
    const title = homepage.querySelector<HTMLElement>('#hero-title');
    if (title) {
      title.querySelectorAll<HTMLElement>(':scope > span').forEach((line) => {
        const words = (line.textContent ?? '').trim().split(/\s+/).filter(Boolean);
        line.textContent = '';
        words.forEach((word, i) => {
          const mask = document.createElement('span');
          mask.className = 'split-mask';
          const inner = document.createElement('span');
          inner.className = 'split-word';
          inner.textContent = word;
          mask.appendChild(inner);
          line.appendChild(mask);
          if (i < words.length - 1) line.appendChild(document.createTextNode(' '));
        });
      });
      gsap.fromTo(title.querySelectorAll('.split-word'),
        { yPercent: 115, rotate: rtl ? -4 : 4 },
        { yPercent: 0, rotate: 0, duration: 1.15, ease: 'power4.out', stagger: 0.09, delay: introDelay + 0.15 });
    }

    // Hero supporting pieces rise in sequence behind the headline.
    gsap.fromTo(
      homepage.querySelectorAll('[data-hero-sequence="1"], [data-hero-sequence="2"], [data-hero-sequence="4"], [data-hero-sequence="5"], [data-hero-sequence="6"]'),
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: introDelay, clearProps: 'opacity' },
    );
    const portrait = homepage.querySelector<HTMLElement>('.hero-portrait');
    if (portrait) {
      gsap.fromTo(portrait,
        { opacity: 0, y: 60, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: 'power3.out', delay: introDelay + 0.25, clearProps: 'opacity' });
    }

    // ---------- Hero scroll-scrub: layers drift apart as you leave ----------
    if (hero) {
      const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } as const;
      gsap.to(homepage.querySelector('.hero-copy'), { y: -70, opacity: 0.25, ease: 'none', scrollTrigger: { ...scrub } });
      const portraitImg = portrait?.querySelector('img');
      if (portraitImg) gsap.fromTo(portraitImg, { y: -18, scale: 1.05 }, { y: 34, scale: 1.12, ease: 'none', scrollTrigger: { ...scrub } });
      if (portrait) gsap.to(portrait, { rotate: dirSign * 1.5, ease: 'none', scrollTrigger: { ...scrub } });
      gsap.to(homepage.querySelector('.hero-orbit'), { y: 140, rotate: dirSign * 24, ease: 'none', scrollTrigger: { ...scrub } });
      gsap.to(homepage.querySelector('.hero-cursor-glow'), { y: 120, ease: 'none', scrollTrigger: { ...scrub } });
    }

    // ---------- Mouse-reactive hero via quickTo (glow, tilt, parallax) ----------
    if (hero && finePointer.matches) {
      const glow = hero.querySelector<HTMLElement>('.hero-cursor-glow');
      const orbit = hero.querySelector<HTMLElement>('.hero-orbit');
      const glowX = glow ? gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3' }) : null;
      const glowY = glow ? gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3' }) : null;
      const tiltY = portrait ? gsap.quickTo(portrait, 'rotationY', { duration: 0.7, ease: 'power3' }) : null;
      const tiltX = portrait ? gsap.quickTo(portrait, 'rotationX', { duration: 0.7, ease: 'power3' }) : null;
      const orbitX = orbit ? gsap.quickTo(orbit, 'x', { duration: 1.1, ease: 'power3' }) : null;
      if (portrait) gsap.set(portrait, { transformPerspective: 1100 });
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        hero.dataset.pointerActive = 'true';
        glowX?.(nx * 260); glowY?.(ny * 150);
        tiltY?.(nx * 6); tiltX?.(ny * -5);
        orbitX?.(nx * 30);
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        delete hero.dataset.pointerActive;
        glowX?.(0); glowY?.(0); tiltY?.(0); tiltX?.(0); orbitX?.(0);
      });

      const magnetic = hero.querySelector<HTMLElement>('[data-magnetic]');
      if (magnetic) {
        const mxTo = gsap.quickTo(magnetic, 'x', { duration: 0.4, ease: 'power3' });
        const myTo = gsap.quickTo(magnetic, 'y', { duration: 0.4, ease: 'power3' });
        magnetic.addEventListener('pointermove', (event) => {
          const rect = magnetic.getBoundingClientRect();
          mxTo((event.clientX - (rect.left + rect.width / 2)) * 0.32);
          myTo((event.clientY - (rect.top + rect.height / 2)) * 0.42);
        }, { passive: true });
        magnetic.addEventListener('pointerleave', () => { mxTo(0); myTo(0); });
      }
    }

    // ---------- Velocity-reactive technology marquee ----------
    const track = homepage.querySelector<HTMLElement>('.technology-track');
    if (track) {
      const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 26, repeat: -1 });
      let resume: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 900);
          loop.timeScale(boost * (self.direction === -1 ? -1 : 1));
          resume?.kill();
          resume = gsap.to(loop, { timeScale: 1, duration: 0.9, ease: 'power2.out', delay: 0.15 });
        },
      });
      const win = homepage.querySelector<HTMLElement>('.technology-window');
      win?.addEventListener('pointerenter', () => { resume?.kill(); gsap.to(loop, { timeScale: 0, duration: 0.4 }); });
      win?.addEventListener('pointerleave', () => gsap.to(loop, { timeScale: 1, duration: 0.6 }));
    }

    // ---------- Section headings: slide + clip scrub ----------
    homepage.querySelectorAll<HTMLElement>('.section-intro').forEach((intro) => {
      const heading = intro.querySelector('h2');
      const eyebrow = intro.querySelector('.eyebrow');
      const lede = intro.querySelector('.section-lede');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: intro, start: 'top 88%', end: 'top 45%', scrub: 0.5 },
      });
      if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, x: dirSign * -46 }, { opacity: 1, x: 0, ease: 'none' }, 0);
      if (heading) tl.fromTo(heading,
        { opacity: 0, y: 64, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0 -12% 0)', ease: 'none' }, 0.05);
      if (lede) tl.fromTo(lede, { opacity: 0, y: 34 }, { opacity: 1, y: 0, ease: 'none' }, 0.25);
    });

    // ---------- Cards: scrubbed rise/tilt + image parallax inside ----------
    const cardGroups = homepage.querySelectorAll<HTMLElement>('.project-grid, .service-grid, .supporting-list');
    cardGroups.forEach((grid) => {
      const cards = Array.from(grid.children) as HTMLElement[];
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { opacity: 0, y: 90, rotate: (index % 2 === 0 ? -1 : 1) * dirSign * 1.2, scale: 0.96 },
          {
            opacity: 1, y: 0, rotate: 0, scale: 1, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 96%', end: 'top 62%', scrub: 0.55 },
          });
        const img = card.querySelector<HTMLElement>('.project-image-wrap img');
        if (img) {
          gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, {
            yPercent: 7, scale: 1.16, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        }
      });
    });

    // ---------- Process: progress line scrubs across the steps ----------
    const processList = homepage.querySelector<HTMLElement>('.process-list');
    if (processList) {
      const progress = document.createElement('span');
      progress.className = 'process-progress';
      progress.setAttribute('aria-hidden', 'true');
      processList.appendChild(progress);
      const vertical = window.matchMedia('(max-width: 56rem)').matches;
      gsap.fromTo(progress,
        vertical ? { scaleY: 0 } : { scaleX: 0 },
        {
          ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
          ease: 'none',
          scrollTrigger: { trigger: processList, start: 'top 78%', end: 'bottom 45%', scrub: 0.5 },
        });
      processList.querySelectorAll<HTMLElement>('.process-step').forEach((step, index) => {
        gsap.fromTo(step, { opacity: 0, y: 56 }, {
          opacity: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: step, start: 'top 94%', end: 'top 66%', scrub: 0.5 },
        });
        const number = step.querySelector('.process-number');
        if (number) {
          gsap.fromTo(number, { scale: 0.7, opacity: 0.35 }, {
            scale: 1.25, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: step, start: 'top 72%', end: 'top 42%', scrub: 0.5 },
          });
        }
        void index;
      });
    }

    // Remaining homepage reveals (about, FAQ, contact CTA) scrub gently.
    homepage.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.closest('.hero-section, .project-grid, .service-grid, .supporting-list, .process-list, .section-intro')) return;
      gsap.fromTo(el, { opacity: 0, y: 70 }, {
        opacity: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 94%', end: 'top 60%', scrub: 0.55 },
      });
    });
  } else {
    // ---------- Inner pages: tasteful heading + card scrub ----------
    document.querySelectorAll<HTMLElement>('.section-intro h2, .projects-page-hero-copy, .duda-projects-page h1').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 48 }, {
        opacity: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 58%', scrub: 0.5 },
      });
    });
    document.querySelectorAll<HTMLElement>('.project-grid > .project-card').forEach((card) => {
      gsap.fromTo(card, { opacity: 0, y: 72, scale: 0.97 }, {
        opacity: 1, y: 0, scale: 1, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top 96%', end: 'top 64%', scrub: 0.55 },
      });
      const img = card.querySelector<HTMLElement>('.project-image-wrap img');
      if (img) {
        gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, {
          yPercent: 7, scale: 1.16, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      }
    });
  }

  // Footer: columns rise in, huge gradient wordmark scrubs up into place.
  const footerShell = document.querySelector<HTMLElement>('.footer-shell');
  if (footerShell) {
    gsap.fromTo(footerShell.querySelectorAll('.footer-brand, .footer-col'),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: footerShell, start: 'top 88%', once: true } });
    const wordmark = footerShell.querySelector<HTMLElement>('.footer-wordmark-text');
    if (wordmark) {
      gsap.fromTo(wordmark, { yPercent: 42, opacity: 0.25 }, {
        yPercent: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: footerShell, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
      });
    }
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
  reducedMotion.addEventListener('change', () => window.location.reload());
}
