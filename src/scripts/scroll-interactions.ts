// Homepage reveals are owned by the GSAP premium-motion system; the
// reveal-once observer below serves inner pages only. If GSAP ever fails
// to load, homepage content simply stays visible (progressive enhancement).
const isHomepage = Boolean(document.querySelector('main[data-homepage]'));
const revealItems = isHomepage ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const processSteps = Array.from(document.querySelectorAll<HTMLElement>('[data-process-step]'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const controller = new AbortController();
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      const passedAboveViewport = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      if (!entry.isIntersecting && !passedAboveViewport) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  document.documentElement.dataset.experienceReady = 'true';
  revealItems.forEach((item) => revealObserver.observe(item));

  let activeStep: HTMLElement | null = null;
  const processObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.target === activeStep) {
        activeStep.removeAttribute('data-process-active');
        activeStep = null;
      }
    }
    const candidate = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!candidate) return;
    if (activeStep && activeStep !== candidate.target) activeStep.removeAttribute('data-process-active');
    activeStep = candidate.target as HTMLElement;
    activeStep.setAttribute('data-process-active', 'true');
  }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-18% 0px -32% 0px' });

  processSteps.forEach((step) => processObserver.observe(step));

  const handleMotionChange = () => {
    if (!reducedMotion.matches) return;
    document.documentElement.removeAttribute('data-experience-ready');
    revealItems.forEach((item) => item.classList.add('is-revealed'));
    processSteps.forEach((step) => step.removeAttribute('data-process-active'));
    revealObserver.disconnect();
    processObserver.disconnect();
    controller.abort();
  };

  reducedMotion.addEventListener('change', handleMotionChange, { signal: controller.signal });
  window.addEventListener('pagehide', () => {
    revealObserver.disconnect();
    processObserver.disconnect();
    controller.abort();
  }, { once: true, signal: controller.signal });
}
