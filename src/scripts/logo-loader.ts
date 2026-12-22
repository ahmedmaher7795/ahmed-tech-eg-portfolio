// Logo loader flight: center-screen logo -> navbar brand mark (FLIP).
// The inline head script in SiteLayout decides play vs skip (once per
// session, reduced-motion) and sets html[data-loader] before first paint.
const root = document.documentElement;
const loader = document.querySelector<HTMLElement>('[data-logo-loader]');

if (loader) {
  if (root.dataset.loader !== 'play') {
    loader.remove();
  } else {
    const logo = loader.querySelector<HTMLImageElement>('.logo-loader__logo');
    const target = document.querySelector<HTMLImageElement>('.brand-lockup img');
    let finished = false;
    const timers: number[] = [];

    document.body.style.overflow = 'hidden';

    const cleanup = () => {
      if (finished) return;
      finished = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      document.body.style.overflow = '';
      root.dataset.loader = 'done';
      loader.remove();
      window.removeEventListener('pointerdown', skip, true);
      window.removeEventListener('keydown', skip, true);
      window.removeEventListener('wheel', skip, true);
      window.removeEventListener('touchstart', skip, true);
    };

    const fly = (duration: number) => {
      if (finished) return;
      root.dataset.loader = 'revealing';
      if (logo && target) {
        const from = logo.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const scale = to.width / logo.offsetWidth;
        logo.style.animation = 'none';
        logo.style.transition = `transform ${duration}ms cubic-bezier(.65, 0, .25, 1), border-radius ${duration}ms ease, opacity ${duration}ms ease`;
        logo.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
        logo.style.borderRadius = '50%';
      }
      loader.classList.add('is-leaving');
      timers.push(window.setTimeout(cleanup, duration + 60));
    };

    function skip() {
      // Any interaction ends the intro almost immediately.
      timers.forEach((timer) => window.clearTimeout(timer));
      fly(200);
    }

    window.addEventListener('pointerdown', skip, true);
    window.addEventListener('keydown', skip, true);
    window.addEventListener('wheel', skip, { capture: true, passive: true });
    window.addEventListener('touchstart', skip, { capture: true, passive: true });

    // Opening beat (CSS), then fly to the navbar; hard cap ~1.5s total.
    timers.push(window.setTimeout(() => fly(620), 780));
    timers.push(window.setTimeout(cleanup, 1600));
  }
}
