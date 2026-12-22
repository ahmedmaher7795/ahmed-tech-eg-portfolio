const selector = document.querySelector<HTMLElement>('[data-service-selector]');

if (selector) {
  const options = Array.from(selector.querySelectorAll<HTMLButtonElement>('[data-service-need]'));
  const details = Array.from(document.querySelectorAll<HTMLElement>('[data-service-card]'));
  const categoryLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-service-link]'));
  const prompt = selector.querySelector<HTMLElement>('[data-selector-prompt]');
  const result = selector.querySelector<HTMLElement>('[data-selector-result]');
  const resultTitle = selector.querySelector<HTMLElement>('[data-selector-title]');

  options.forEach((option) => {
    option.addEventListener('click', () => {
      const selectedId = option.dataset.serviceNeed;
      if (!selectedId) return;

      options.forEach((item) => item.setAttribute('aria-pressed', String(item === option)));
      details.forEach((detail) => {
        const selected = detail.dataset.serviceCard === selectedId;
        detail.toggleAttribute('data-selected', selected);
      });
      categoryLinks.forEach((category) => {
        category.toggleAttribute('data-selected', category.dataset.serviceLink === selectedId);
      });

      const selectedDetail = details.find((detail) => detail.dataset.serviceCard === selectedId);
      const title = selectedDetail?.querySelector('h3')?.textContent?.trim();
      if (title && resultTitle && result) {
        resultTitle.textContent = title;
        result.hidden = false;
        if (prompt) prompt.hidden = true;
      }
    });
  });
}

const orbitStage = document.querySelector<HTMLElement>('[data-technology-orbit]');

if (orbitStage) {
  const portrait = orbitStage.querySelector<HTMLElement>('.services-page-portrait');
  const orbitContainer = orbitStage.querySelector<HTMLUListElement>('.services-capability-labels');
  const orbitChips = Array.from(orbitStage.querySelectorAll<HTMLElement>('[data-orbit-chip]'));
  const desktopPointer = window.matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isVisible = false;
  let frame = 0;
  let previousTime = 0;
  let orbitPhase = 0;
  let radiusX = 0;
  let radiusY = 0;
  let portraitHalfWidth = 0;
  let portraitHalfHeight = 0;
  // Tighter clearance on laptop widths so the orbit fits beside the copy;
  // the compact hero layout in services-page.css covers the same range.
  const orbitClearance = () => (window.innerWidth < 1100 ? 10 : window.innerWidth < 1360 ? 12 : 24);
  const motionItems = orbitChips.map((node, index) => {
    node.style.setProperty('--orbit-delay', `${index * 55}ms`);
    node.addEventListener('pointerenter', () => {
      node.setAttribute('data-orbit-paused', '');
      orbitStage.setAttribute('data-orbit-paused', '');
    });
    node.addEventListener('pointerleave', () => {
      node.removeAttribute('data-orbit-paused');
      if (!orbitStage.querySelector('[data-orbit-chip]:hover') && !orbitStage.querySelector('[data-orbit-chip]:focus')) orbitStage.removeAttribute('data-orbit-paused');
    });
    node.addEventListener('focusin', () => {
      node.setAttribute('data-orbit-paused', '');
      orbitStage.setAttribute('data-orbit-paused', '');
    });
    node.addEventListener('focusout', (event) => {
      if (!node.contains(event.relatedTarget as Node | null)) {
        node.removeAttribute('data-orbit-paused');
        if (!orbitStage.querySelector('[data-orbit-chip]:hover') && !orbitStage.querySelector('[data-orbit-chip]:focus')) orbitStage.removeAttribute('data-orbit-paused');
      }
    });
    return { node, offset: (index / orbitChips.length) * Math.PI * 2, width: 0, height: 0 };
  });

  let centerX = 0;
  let centerY = 0;

  const safeScaleFor = (angle: number, width: number, height: number) => {
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    const halfWidth = portraitHalfWidth + width / 2;
    const halfHeight = portraitHalfHeight + height / 2;
    const clearanceAt = (scale: number) => {
      const gapX = Math.max(scale * radiusX * cos - halfWidth, 0);
      const gapY = Math.max(scale * radiusY * sin - halfHeight, 0);
      return Math.hypot(gapX, gapY);
    };

    const clearance = orbitClearance();
    let low = 1;
    let high = 2;
    while (clearanceAt(high) < clearance) high *= 2;
    for (let step = 0; step < 22; step += 1) {
      const middle = (low + high) / 2;
      if (clearanceAt(middle) >= clearance) high = middle;
      else low = middle;
    }
    return high;
  };

  const positionChips = () => {
    for (const item of motionItems) {
      const angle = orbitPhase + item.offset;
      const scale = safeScaleFor(angle, item.width, item.height);
      item.node.style.left = `${centerX + Math.cos(angle) * radiusX * scale - item.width / 2}px`;
      item.node.style.top = `${centerY + Math.sin(angle) * radiusY * scale - item.height / 2}px`;
    }
  };

  const measureOrbit = () => {
    if (!portrait || !orbitContainer || !orbitStage.hasAttribute('data-orbit-ready')) return false;
    const orbitRect = orbitContainer.getBoundingClientRect();
    const portraitRect = portrait.getBoundingClientRect();
    const chipRects = motionItems.map((item) => {
      const rect = item.node.getBoundingClientRect();
      item.width = rect.width;
      item.height = rect.height;
      return rect;
    });
    const widestChip = Math.max(...chipRects.map((rect) => rect.width));
    const tallestChip = Math.max(...chipRects.map((rect) => rect.height));
    portraitHalfWidth = portraitRect.width / 2;
    portraitHalfHeight = portraitRect.height / 2;
    centerX = portraitRect.left + portraitRect.width / 2 - orbitRect.left;
    centerY = portraitRect.top + portraitRect.height / 2 - orbitRect.top;
    radiusX = portraitRect.width / 2 + widestChip / 2 + orbitClearance();
    radiusY = portraitRect.height / 2 + tallestChip / 2 + orbitClearance();

    const siteContainer = orbitStage.closest<HTMLElement>('.services-page-hero-inner');
    if (!siteContainer) return false;
    const containerRect = siteContainer.getBoundingClientRect();
    const centerAbsX = portraitRect.left + portraitRect.width / 2;
    const centerAbsY = portraitRect.top + portraitRect.height / 2;
    const outerWidth = radiusX + widestChip / 2;
    const outerHeight = radiusY + tallestChip / 2;
    const fitsContainer = centerAbsX - outerWidth >= containerRect.left - 1
      && centerAbsX + outerWidth <= containerRect.right + 1
      && centerAbsY - outerHeight >= containerRect.top - 1
      && centerAbsY + outerHeight <= containerRect.bottom + 1;
    if (!fitsContainer) return false;

    positionChips();
    return true;
  };

  const animateOrbit = (time: number) => {
    frame = 0;
    if (!isVisible || document.visibilityState === 'hidden' || !orbitStage.hasAttribute('data-orbit-ready')) return;
    const delta = previousTime ? Math.min(time - previousTime, 80) / 1000 : 0;
    previousTime = time;
    if (!orbitStage.hasAttribute('data-orbit-paused')) orbitPhase = (orbitPhase + (delta / 64) * Math.PI * 2) % (Math.PI * 2);
    positionChips();
    frame = window.requestAnimationFrame(animateOrbit);
  };

  const stopOrbit = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    orbitPhase = 0;
    orbitStage.removeAttribute('data-orbit-ready');
    orbitStage.removeAttribute('data-orbit-paused');
    motionItems.forEach(({ node }) => {
      node.style.removeProperty('left');
      node.style.removeProperty('top');
    });
  };

  const startOrbit = () => {
    if (!desktopPointer.matches || reducedMotion.matches || !portrait || !('IntersectionObserver' in window)) {
      stopOrbit();
      return;
    }
    orbitStage.setAttribute('data-orbit-ready', '');
    if (!measureOrbit()) {
      stopOrbit();
      return;
    }
    if (isVisible && document.visibilityState !== 'hidden' && !frame) frame = window.requestAnimationFrame(animateOrbit);
  };

  if ('IntersectionObserver' in window) {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        if (orbitStage.hasAttribute('data-orbit-ready') && !frame && document.visibilityState !== 'hidden') frame = window.requestAnimationFrame(animateOrbit);
      } else {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
    }, { rootMargin: '80px' });
    visibilityObserver.observe(orbitStage);
  } else {
    isVisible = true;
  }

  const refreshOrbit = () => {
    if (!desktopPointer.matches || reducedMotion.matches || !('IntersectionObserver' in window)) {
      stopOrbit();
      return;
    }
    if (!orbitStage.hasAttribute('data-orbit-ready')) {
      startOrbit();
      return;
    }
    if (!measureOrbit()) stopOrbit();
  };

  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(refreshOrbit);
    resizeObserver.observe(orbitStage);
    if (portrait) resizeObserver.observe(portrait);
  } else {
    window.addEventListener('resize', refreshOrbit, { passive: true });
  }
  desktopPointer.addEventListener('change', startOrbit);
  reducedMotion.addEventListener('change', startOrbit);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    } else if (isVisible && orbitStage.hasAttribute('data-orbit-ready') && !frame) {
      frame = window.requestAnimationFrame(animateOrbit);
    }
  });

  if (desktopPointer.matches && !reducedMotion.matches && 'IntersectionObserver' in window) startOrbit();

  if (desktopPointer.matches) {
    orbitStage.addEventListener('pointermove', (event) => {
      const rect = orbitStage.getBoundingClientRect();
      orbitStage.style.setProperty('--portrait-pointer-x', `${event.clientX - rect.left}px`);
      orbitStage.style.setProperty('--portrait-pointer-y', `${event.clientY - rect.top}px`);
    });
    orbitStage.addEventListener('pointerleave', () => {
      orbitStage.style.setProperty('--portrait-pointer-x', '50%');
      orbitStage.style.setProperty('--portrait-pointer-y', '50%');
    });
  }
}
