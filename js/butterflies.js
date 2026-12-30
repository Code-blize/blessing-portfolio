/* =========================================================
   Obasi-Uzoma Blessing — Ambient Meadow Butterflies
   - 5 butterflies in the sunlit meadow hero (4 on mobile)
   - 3 calmer, softer ones keep drifting while reading (2 on mobile)
   - Auto-syncs with Motion: On/Off toggle & reduced-motion
   ========================================================= */
(() => {
  'use strict';

  const PALETTES = [
    { outer: '#6f95d6', inner: '#b9d1f6', body: '#314261' }, // periwinkle blue
    { outer: '#d98c92', inner: '#f4ced2', body: '#5a3639' }, // dusty rose (matches bow)
    { outer: '#e6b84c', inner: '#fae49c', body: '#5c4616' }, // buttercup gold
    { outer: '#f2eee4', inner: '#d9d3c3', body: '#4a473e' }, // meadow cream
    { outer: '#9b82c7', inner: '#d8cbee', body: '#43355c' }  // soft lavender
  ];

  const style = document.createElement('style');
  style.textContent = `
    .butterfly-sky {
      position: fixed;
      inset: 0;
      z-index: 45;
      pointer-events: none;
      overflow: hidden;
    }
    .bfly {
      position: absolute;
      top: 0;
      left: 0;
      width: var(--bfly-size, 26px);
      height: calc(var(--bfly-size, 26px) * 0.8);
      transform: translate3d(-100px, -100px, 0);
      will-change: transform, opacity;
      opacity: 0;
      transition: opacity 0.85s ease;
      filter: drop-shadow(0 3px 6px rgba(24, 42, 20, 0.16));
    }
    .bfly svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .bfly-wing-l,
    .bfly-wing-r {
      transform-box: view-box;
      transform-origin: 20px 16px;
      animation: bflyFlapL var(--flap-dur, 0.34s) ease-in-out infinite alternate;
    }
    .bfly-wing-r {
      animation-name: bflyFlapR;
    }
    @keyframes bflyFlapL {
      0%   { transform: scaleX(1) rotate(-3deg); }
      100% { transform: scaleX(0.24) rotate(8deg); }
    }
    @keyframes bflyFlapR {
      0%   { transform: scaleX(1) rotate(3deg); }
      100% { transform: scaleX(0.24) rotate(-8deg); }
    }
    body.reduce-motion .bfly-wing-l,
    body.reduce-motion .bfly-wing-r {
      animation-play-state: paused !important;
    }
    body.reduce-motion .butterfly-sky {
      opacity: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      .butterfly-sky {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);

  const sky = document.createElement('div');
  sky.className = 'butterfly-sky';
  sky.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sky);

  const isMobile = () => window.innerWidth < 768;
  const totalCount = isMobile() ? 4 : 5;
  const readingKeepCount = isMobile() ? 2 : 3;

  function makeButterflySvg(palette) {
    return `
      <svg viewBox="0 0 40 32" fill="none" aria-hidden="true">
        <g class="bfly-wing-l">
          <path d="M19 15 C14 5, 2 3, 4 13 C5 19, 13 20, 19 17 Z" fill="${palette.outer}" fill-opacity="0.92" />
          <path d="M18 16 C12 9, 6 9, 7 14 C8 17, 13 17, 18 16.5 Z" fill="${palette.inner}" fill-opacity="0.82" />
          <path d="M19 17 C13 19, 7 24, 11 28 C15 30, 19 24, 19.5 18 Z" fill="${palette.outer}" fill-opacity="0.84" />
          <circle cx="13" cy="23" r="1.4" fill="${palette.inner}" fill-opacity="0.9" />
        </g>
        <g class="bfly-wing-r">
          <path d="M21 15 C26 5, 38 3, 36 13 C35 19, 27 20, 21 17 Z" fill="${palette.outer}" fill-opacity="0.92" />
          <path d="M22 16 C28 9, 34 9, 33 14 C32 17, 27 17, 22 16.5 Z" fill="${palette.inner}" fill-opacity="0.82" />
          <path d="M21 17 C27 19, 33 24, 29 28 C25 30, 21 24, 20.5 18 Z" fill="${palette.outer}" fill-opacity="0.84" />
          <circle cx="27" cy="23" r="1.4" fill="${palette.inner}" fill-opacity="0.9" />
        </g>
        <ellipse cx="20" cy="17" rx="1.4" ry="5.5" fill="${palette.body}" />
        <path d="M19.3 12 C18 8.5, 16.5 7.5, 15.5 7.5 M20.7 12 C22 8.5, 23.5 7.5, 24.5 7.5" stroke="${palette.body}" stroke-width="0.9" stroke-linecap="round" />
      </svg>
    `;
  }

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  const heroTrack = document.getElementById('meadowTrack');

  function inReadingZone() {
    if (!heroTrack) return false;
    const rect = heroTrack.getBoundingClientRect();
    return rect.bottom < vh * 0.65;
  }

  function pickTarget(reading) {
    const padX = 28;
    const topMin = 84;
    const botMax = Math.max(topMin + 120, vh - 80);

    if (reading) {
      // Gently favor left/right edges while reading so cards stay calm
      const preferMargin = !isMobile() ? Math.random() < 0.72 : Math.random() < 0.58;
      if (preferMargin) {
        const side = Math.random() < 0.5 ? 0 : 1;
        const marginW = Math.min(vw * 0.2, 190);
        return {
          x: side === 0 ? padX + Math.random() * marginW : vw - padX - Math.random() * marginW,
          y: topMin + Math.random() * (botMax - topMin)
        };
      }
      return {
        x: padX + Math.random() * (vw - padX * 2),
        y: topMin + Math.random() * (botMax - topMin)
      };
    }

    return {
      x: padX + Math.random() * (vw - padX * 2),
      y: vh * 0.16 + Math.random() * (vh * 0.64)
    };
  }

  const butterflies = [];
  for (let i = 0; i < totalCount; i++) {
    const palette = PALETTES[i % PALETTES.length];
    const el = document.createElement('div');
    el.className = 'bfly';
    const size = isMobile() ? 20 + Math.random() * 8 : 24 + Math.random() * 11;
    const flapDur = 0.26 + Math.random() * 0.18;
    el.style.setProperty('--bfly-size', `${size.toFixed(1)}px`);
    el.style.setProperty('--flap-dur', `${flapDur.toFixed(2)}s`);
    el.innerHTML = makeButterflySvg(palette);
    sky.appendChild(el);

    const startX = 40 + Math.random() * Math.max(200, vw - 80);
    const startY = vh * (0.25 + Math.random() * 0.45);
    butterflies.push({
      el,
      size,
      keepWhenReading: i < readingKeepCount,
      x: startX,
      y: startY,
      vx: (Math.random() - 0.5) * 32,
      vy: (Math.random() - 0.5) * 18,
      angle: 0,
      phase: Math.random() * Math.PI * 2,
      speed: (isMobile() ? 32 : 40) + Math.random() * 22,
      target: pickTarget(false),
      retargetAt: 0
    });
  }

  function wrapAngleDiff(diff) {
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    return diff;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = null;
  let lastTime = 0;

  function isPaused() {
    return (
      prefersReduced.matches ||
      document.body.classList.contains('reduce-motion') ||
      document.hidden
    );
  }

  function step(now) {
    if (isPaused()) {
      rafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 0.016));
    lastTime = now;
    const reading = inReadingZone();

    for (let i = 0; i < butterflies.length; i++) {
      const b = butterflies[i];
      const dx = b.target.x - b.x;
      const dy = b.target.y - b.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 42 || now > b.retargetAt) {
        b.target = pickTarget(reading);
        b.retargetAt = now + 3800 + Math.random() * 4400;
      }

      const desiredSpeed = b.speed * (reading ? 0.62 : 1.0);
      const safeDist = Math.max(1, dist);
      const steerX = (dx / safeDist) * desiredSpeed;
      const steerY = (dy / safeDist) * desiredSpeed;

      b.phase += dt * (reading ? 2.1 : 3.2);
      b.vx += ((steerX + Math.cos(b.phase * 0.7) * 14) - b.vx) * Math.min(1, dt * 1.6);
      b.vy += ((steerY + Math.sin(b.phase * 1.4) * 20) - b.vy) * Math.min(1, dt * 1.6);

      b.x += b.vx * dt;
      b.y += b.vy * dt;

      const targetAngle = Math.atan2(b.vy, b.vx) * (180 / Math.PI) + 90;
      b.angle += wrapAngleDiff(targetAngle - b.angle) * Math.min(1, dt * 5.2);

      const targetOpacity = reading ? (b.keepWhenReading ? 0.56 : 0) : 0.94;
      const scale = reading ? 0.86 : 1.0;

      b.el.style.opacity = String(targetOpacity);
      b.el.style.transform =
        `translate3d(${(b.x - b.size / 2).toFixed(1)}px, ${(b.y - b.size * 0.4).toFixed(1)}px, 0) ` +
        `rotate(${b.angle.toFixed(1)}deg) scale(${scale})`;
    }

    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    if (rafId !== null || isPaused()) return;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const observer = new MutationObserver(() => {
    if (isPaused()) stop();
    else start();
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (typeof prefersReduced.addEventListener === 'function') {
    prefersReduced.addEventListener('change', () => {
      if (isPaused()) stop();
      else start();
    });
  }

  window.addEventListener('resize', () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
  }, { passive: true });

  start();
})();
