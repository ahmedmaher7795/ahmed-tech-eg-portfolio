// Homepage creative motion: mouse-reactive hero (parallax + glow + tilt +
// magnetic primary button), animated stat counters, and staggered reveal
// directions. Progressive enhancement only: content is fully visible with
// no JS, on touch devices, and with prefers-reduced-motion.
const homepage = document.querySelector<HTMLElement>('main[data-homepage]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

if (homepage && !reducedMotion.matches) {
  // --- Stagger + varied reveal directions for homepage grids ---
  const grids = homepage.querySelectorAll<HTMLElement>(
    '.project-grid, .service-grid, .supporting-list, .process-list, .hero-stats',
  );
  grids.forEach((grid) => {
    Array.from(grid.children).forEach((child, index) => {
      const el = child as HTMLElement;
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
      if (el.hasAttribute('data-reveal')) {
        el.dataset.revealDir = index % 3 === 0 ? 'start' : index % 3 === 1 ? 'up' : 'end';
      }
    });
  });

  // --- Animated counters (values stay correct in HTML for no-JS/SEO) ---
  const counters = Array.from(homepage.querySelectorAll<HTMLElement>('[data-counter]'));
  const animateCounter = (el: HTMLElement) => {
    const raw = el.textContent?.trim() ?? '';
    const match = raw.match(/^([+]?)(\d+)(\+|%)?$/);
    if (!match) return;
    const [, prefix, digits, suffix = ''] = match;
    const target = Number(digits);
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  // --- Mouse-reactive hero (fine pointers only) ---
  const hero = homepage.querySelector<HTMLElement>('[data-hero-motion]');
  if (hero && finePointer.matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let running = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      hero.style.setProperty('--mx', currentX.toFixed(4));
      hero.style.setProperty('--my', currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.0005 || Math.abs(targetY - currentY) > 0.0005) {
        rafId = requestAnimationFrame(render);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(render);
      }
    };

    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      hero.dataset.pointerActive = 'true';
      kick();
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      delete hero.dataset.pointerActive;
      kick();
    });

    // Magnetic primary button: gentle pull toward the cursor.
    const magnetic = hero.querySelector<HTMLElement>('[data-magnetic]');
    if (magnetic) {
      magnetic.addEventListener('pointermove', (event) => {
        const rect = magnetic.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        magnetic.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      }, { passive: true });
      magnetic.addEventListener('pointerleave', () => {
        magnetic.style.transform = '';
      });
    }

    window.addEventListener('pagehide', () => cancelAnimationFrame(rafId), { once: true });
  }
}
