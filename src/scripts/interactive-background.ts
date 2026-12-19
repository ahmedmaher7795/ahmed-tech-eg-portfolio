type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
};

const root = document.querySelector<HTMLElement>('[data-interactive-background]');
const canvas = root?.querySelector<HTMLCanvasElement>('[data-particle-canvas]');
const spotlight = root?.querySelector<HTMLElement>('[data-cursor-spotlight]');
const grid = root?.querySelector<HTMLElement>('.interactive-background__grid');
const context = canvas?.getContext('2d', { alpha: true });

if (root && canvas && context) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const controller = new AbortController();
  const particles: Particle[] = [];
  const linkDistance = 150;
  const linkDistanceSquared = linkDistance * linkDistance;
  const dprLimit = 1.5;
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime = 0;
  let targetX = -1000;
  let targetY = -1000;
  let pointerX = -1000;
  let pointerY = -1000;
  let pointerActive = false;
  let isTouch = !finePointer.matches;

  const random = (min: number, max: number) => min + Math.random() * (max - min);

  const targetParticleCount = () => {
    const areaCount = Math.round((width * height) / 34000);
    const desktopCount = Math.max(12, Math.min(42, areaCount));
    return isTouch ? Math.max(6, Math.round(desktopCount * 0.42)) : desktopCount;
  };

  const resizeCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, dprLimit);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desiredCount = targetParticleCount();
    while (particles.length < desiredCount) {
      particles.push({
        x: random(0, width),
        y: random(0, height),
        vx: random(-5, 5),
        vy: random(-4, 4),
        radius: random(1.05, 2.1),
        alpha: random(0.38, 0.72),
      });
    }
    if (particles.length > desiredCount) particles.splice(desiredCount);
  };

  const clearCanvas = () => context.clearRect(0, 0, width, height);

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    root.dataset.motionPaused = 'true';
    clearCanvas();
  };

  const draw = (time: number) => {
    frame = 0;
    if (document.visibilityState === 'hidden' || reducedMotion.matches) return;

    const elapsed = previousTime ? Math.min((time - previousTime) / 1000, 0.04) : 0;
    previousTime = time;
    context.clearRect(0, 0, width, height);

    if (pointerActive) {
      pointerX += (targetX - pointerX) * 0.24;
      pointerY += (targetY - pointerY) * 0.24;
      if (spotlight) {
        spotlight.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      }
      if (grid && !isTouch) {
        const shiftX = ((pointerX / width) - 0.5) * 10;
        const shiftY = ((pointerY / height) - 0.5) * 7;
        grid.style.setProperty('--grid-shift-x', `${shiftX.toFixed(2)}px`);
        grid.style.setProperty('--grid-shift-y', `${shiftY.toFixed(2)}px`);
      }
    }

    for (const particle of particles) {
      if (pointerActive && !isTouch) {
        const dx = particle.x - pointerX;
        const dy = particle.y - pointerY;
        const distanceSquared = dx * dx + dy * dy;
        const influence = 180;
        if (distanceSquared < influence * influence && distanceSquared > 1) {
          const distance = Math.sqrt(distanceSquared);
          const force = (1 - distance / influence) * 18;
          particle.vx += (dx / distance) * force * elapsed;
          particle.vy += (dy / distance) * force * elapsed;
        }
      }

      const maxSpeed = isTouch ? 4 : 7.5;
      const speed = Math.hypot(particle.vx, particle.vy);
      if (speed > maxSpeed) {
        particle.vx = (particle.vx / speed) * maxSpeed;
        particle.vy = (particle.vy / speed) * maxSpeed;
      }
      particle.x += particle.vx * elapsed;
      particle.y += particle.vy * elapsed;
      if (particle.x < -8) particle.x = width + 8;
      if (particle.x > width + 8) particle.x = -8;
      if (particle.y < -8) particle.y = height + 8;
      if (particle.y > height + 8) particle.y = -8;
    }

    for (let i = 0; i < particles.length; i += 1) {
      const first = particles[i];
      for (let j = i + 1; j < particles.length; j += 1) {
        const second = particles[j];
        const dx = first.x - second.x;
        const dy = first.y - second.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= linkDistanceSquared) continue;
        const strength = 1 - Math.sqrt(distanceSquared) / linkDistance;
        context.strokeStyle = `rgba(96, 165, 250, ${strength * 0.25})`;
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
      }
    }

    for (const particle of particles) {
      context.fillStyle = `rgba(147, 197, 253, ${particle.alpha})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }

    frame = requestAnimationFrame(draw);
  };

  const start = () => {
    if (frame || document.visibilityState === 'hidden' || reducedMotion.matches) return;
    root.dataset.motionPaused = 'false';
    frame = requestAnimationFrame(draw);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') {
      if (!isTouch) {
        isTouch = true;
        handlePointerLeave();
        resizeCanvas();
      }
      return;
    }
    const wasTouch = isTouch;
    isTouch = !finePointer.matches;
    if (isTouch) {
      handlePointerLeave();
      return;
    }
    if (wasTouch) resizeCanvas();
    targetX = event.clientX;
    targetY = event.clientY;
    if (!pointerActive) {
      pointerX = targetX;
      pointerY = targetY;
    }
    pointerActive = true;
    root.dataset.pointerActive = 'true';
  };

  const handlePointerLeave = () => {
    pointerActive = false;
    root.dataset.pointerActive = 'false';
    if (grid) {
      grid.style.setProperty('--grid-shift-x', '0px');
      grid.style.setProperty('--grid-shift-y', '0px');
    }
  };

  const updatePointerCapability = () => {
    isTouch = !finePointer.matches;
    if (isTouch) handlePointerLeave();
    resizeCanvas();
    if (reducedMotion.matches) stop();
    else start();
  };

  const handleMotionChange = () => {
    if (reducedMotion.matches) stop();
    else start();
  };

  resizeCanvas();
  root.dataset.pointerActive = 'false';
  root.dataset.motionPaused = 'false';
  window.addEventListener('resize', resizeCanvas, { passive: true, signal: controller.signal });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else start();
  }, { signal: controller.signal });
  window.addEventListener('pagehide', () => {
    stop();
    controller.abort();
  }, { once: true, signal: controller.signal });
  finePointer.addEventListener('change', updatePointerCapability, { signal: controller.signal });
  reducedMotion.addEventListener('change', handleMotionChange, { signal: controller.signal });

  window.addEventListener('pointermove', handlePointerMove, { passive: true, signal: controller.signal });
  window.addEventListener('pointerout', (event) => {
    if ((event as PointerEvent).relatedTarget === null) handlePointerLeave();
  }, { passive: true, signal: controller.signal });

  if (reducedMotion.matches) stop();
  else start();
}
