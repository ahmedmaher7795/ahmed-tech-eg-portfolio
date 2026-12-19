const hero = document.querySelector<HTMLElement>('.about-page-hero');
const portrait = hero?.querySelector<HTMLElement>('.about-page-portrait');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

let pointerFrame = 0;
let pointerX = 0;
let pointerY = 0;

const resetPointer = () => {
  if (pointerFrame) cancelAnimationFrame(pointerFrame);
  pointerFrame = 0;
  hero?.style.removeProperty('--about-glow-x');
  hero?.style.removeProperty('--about-glow-y');
  portrait?.style.removeProperty('--about-frame-x');
  portrait?.style.removeProperty('--about-frame-y');
  portrait?.style.removeProperty('--about-frame-back-x');
  portrait?.style.removeProperty('--about-frame-back-y');
};

if (hero && portrait && finePointer.matches && !reducedMotion.matches) {
  const paintPointer = () => {
    pointerFrame = 0;
    const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
    const movement = window.matchMedia('(max-width: 64rem)').matches ? .5 : 1;
    hero.style.setProperty('--about-glow-x', `${(document.documentElement.dir === 'rtl' ? 25 : 75) + pointerX * 8 * direction * movement}%`);
    hero.style.setProperty('--about-glow-y', `${48 + pointerY * 7 * movement}%`);
    portrait.style.setProperty('--about-frame-x', `${pointerX * -3 * movement}px`);
    portrait.style.setProperty('--about-frame-y', `${pointerY * -3 * movement}px`);
    portrait.style.setProperty('--about-frame-back-x', `${pointerX * 2 * movement}px`);
    portrait.style.setProperty('--about-frame-back-y', `${pointerY * 2 * movement}px`);
  };

  const queuePointerPaint = () => {
    if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    pointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
    pointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
    queuePointerPaint();
  };

  hero.addEventListener('pointermove', handlePointerMove, { passive: true });
  hero.addEventListener('pointerleave', resetPointer, { passive: true });
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    hero.removeEventListener('pointermove', handlePointerMove);
    hero.removeEventListener('pointerleave', resetPointer);
    resetPointer();
  }, { once: true });
  window.addEventListener('pagehide', () => {
    hero.removeEventListener('pointermove', handlePointerMove);
    hero.removeEventListener('pointerleave', resetPointer);
    resetPointer();
  }, { once: true });
}

const track = document.querySelector<HTMLOListElement>('[data-journey-track]');
const steps = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-journey-step]')) : [];

if (track && steps.length && 'IntersectionObserver' in window && !reducedMotion.matches) {
  const ratios = new Map<HTMLElement, number>();
  let activeStep: HTMLElement | undefined;
  let trackIsNear = false;
  let progressFrame = 0;

  const setProgress = () => {
    progressFrame = 0;
    if (!trackIsNear) return;
    const bounds = track.getBoundingClientRect();
    const start = bounds.top + window.scrollY - window.innerHeight * .72;
    const end = bounds.bottom + window.scrollY - window.innerHeight * .45;
    const progress = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start)));
    track.style.setProperty('--journey-progress', progress.toFixed(3));
  };

  const queueProgress = () => {
    if (trackIsNear && !progressFrame) progressFrame = requestAnimationFrame(setProgress);
  };

  const stepObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const step = entry.target as HTMLElement;
      if (entry.isIntersecting) ratios.set(step, entry.intersectionRatio);
      else ratios.delete(step);
    }

    const nextStep = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (activeStep && activeStep !== nextStep) activeStep.removeAttribute('data-journey-active');
    activeStep = nextStep;
    activeStep?.setAttribute('data-journey-active', 'true');
  }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-30% 0px -34% 0px' });

  const trackObserver = new IntersectionObserver(([entry]) => {
    trackIsNear = entry.isIntersecting;
    queueProgress();
  }, { rootMargin: '180px 0px' });

  steps.forEach((step) => stepObserver.observe(step));
  trackObserver.observe(track);
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress, { passive: true });

  const cleanup = () => {
    stepObserver.disconnect();
    trackObserver.disconnect();
    window.removeEventListener('scroll', queueProgress);
    window.removeEventListener('resize', queueProgress);
    if (progressFrame) cancelAnimationFrame(progressFrame);
  };

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    cleanup();
    activeStep?.removeAttribute('data-journey-active');
    track.style.removeProperty('--journey-progress');
  }, { once: true });
  window.addEventListener('pagehide', cleanup, { once: true });
}
