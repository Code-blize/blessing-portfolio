/* =========================================================
   Obasi-Uzoma Blessing — Step 3 Interactive Meadow Logic
   - Frame 1 -> Frame 2 scroll-linked cross-fade
   - Tap bear to wave hello (toggles Frame 2 smoothly)
   - Click grass to plant wildflowers; click sky for golden wisps
   - Floating pollen, mobile menu, motion toggle, progress dots
   ========================================================= */

(() => {
  'use strict';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  const track = document.getElementById('meadowTrack');
  const stage = document.getElementById('meadowStage');
  const artWrap = document.getElementById('meadowArtWrap');
  const pollenLayer = document.getElementById('pollenLayer');
  const flowerLayer = document.getElementById('flowerLayer');
  const bearTrigger = document.getElementById('bearTrigger');
  const stageDots = Array.from(document.querySelectorAll('.stage-dot'));

  const bloomCountWrap = document.getElementById('bloomCountWrap');
  const bloomCountEl = document.getElementById('bloomCount');
  const clearBloomsBtn = document.getElementById('clearBloomsBtn');
  const motionToggle = document.getElementById('motionToggle');
  const liveRegion = document.getElementById('liveRegion');
  const nextSection = document.getElementById('workspace-next');

  if (!track || !stage || !artWrap) return;

  const MAX_BLOOMS = 48;
  const plantedBlooms = [];
  let manualGreeting = false;
  let scrollRaf = null;
  let scrollIdleTimer = null;

  /* ---------- Motion Preference ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionReduced = prefersReduced.matches;

  function applyMotionState() {
    document.body.classList.toggle('reduce-motion', motionReduced);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(motionReduced));
      motionToggle.textContent = motionReduced ? 'Motion: Off' : 'Motion: On';
    }
  }

  applyMotionState();

  if (motionToggle) {
    motionToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      motionReduced = !motionReduced;
      applyMotionState();
      announce(motionReduced ? 'Ambient motion paused.' : 'Ambient motion resumed.');
    });
  }

  prefersReduced.addEventListener?.('change', (e) => {
    motionReduced = e.matches;
    applyMotionState();
  });

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    requestAnimationFrame(() => {
      liveRegion.textContent = msg;
    });
  }

  /* ---------- Mobile Menu ---------- */
  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (!mobileNav.hidden && !header.contains(e.target)) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- Scroll-Driven Frame 1 -> Frame 2 Cross-Fade ---------- */
  function getTrackMetrics() {
    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    const rawProgress = -rect.top / maxScroll;
    const progress = Math.min(1, Math.max(0, rawProgress));
    return { rect, maxScroll, progress };
  }

  function updateHeroFromScroll(isUserScrolling = false) {
    const { progress } = getTrackMetrics();

    if (isUserScrolling) {
      stage.classList.add('is-scrolling');
      clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(() => {
        stage.classList.remove('is-scrolling');
      }, 140);
    }

    // Release manual bear toggle once user scrolls past the opening beat
    if (manualGreeting && progress > 0.25) {
      manualGreeting = false;
    }

    // Compute smooth Frame 2 opacity between progress 0.12 and 0.56
    const scrollWave = Math.min(1, Math.max(0, (progress - 0.12) / 0.44));
    const waveOpacity = manualGreeting ? 1 : scrollWave;

    // Gentle bottom cream fade as visitor leaves the meadow track
    const exitFade = Math.min(1, Math.max(0, (progress - 0.68) / 0.3));

    stage.style.setProperty('--wave-opacity', waveOpacity.toFixed(3));
    stage.style.setProperty('--exit-fade', exitFade.toFixed(3));

    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }

    if (bearTrigger) {
      bearTrigger.setAttribute('aria-pressed', String(waveOpacity > 0.6));
    }

    // Highlight active dot
    let activeStep = 0;
    if (progress >= 0.85) activeStep = 2;
    else if (waveOpacity >= 0.55) activeStep = 1;

    stageDots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeStep);
    });
  }

  function scheduleScrollUpdate(isUserScrolling) {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      updateHeroFromScroll(isUserScrolling);
    });
  }

  window.addEventListener('scroll', () => scheduleScrollUpdate(true), { passive: true });
  window.addEventListener('resize', () => scheduleScrollUpdate(false));
  updateHeroFromScroll(false);

  /* ---------- Tap Bear to Wave Hello ---------- */
  if (bearTrigger) {
    bearTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const { progress } = getTrackMetrics();

      stage.classList.remove('is-scrolling');
      if (progress < 0.25) {
        manualGreeting = !manualGreeting;
        updateHeroFromScroll(false);
        announce(
          manualGreeting
            ? 'The bear turned around and waved: I am Obasi-Uzoma Blessing.'
            : 'The bear turned back toward the sunlit clouds.'
        );
      } else {
        // Scroll back to the quiet opening frame smoothly
        manualGreeting = false;
        window.scrollTo({ top: 0, behavior: motionReduced ? 'auto' : 'smooth' });
      }
    });
  }

  /* ---------- Right-Side Progress Dots ---------- */
  stageDots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const step = Number(dot.dataset.step);
      const { maxScroll } = getTrackMetrics();
      const behavior = motionReduced ? 'auto' : 'smooth';

      if (step === 0) {
        manualGreeting = false;
        window.scrollTo({ top: 0, behavior });
      } else if (step === 1) {
        manualGreeting = false;
        window.scrollTo({ top: Math.round(track.offsetTop + maxScroll * 0.62), behavior });
      } else if (step === 2 && nextSection) {
        nextSection.scrollIntoView({ behavior });
      }
    });
  });

  /* ---------- Ambient Floating Dandelion Pollen ---------- */
  function seedPollen() {
    if (!pollenLayer) return;
    const count = window.innerWidth < 640 ? 10 : 16;

    for (let i = 0; i < count; i++) {
      const mote = document.createElement('span');
      mote.className = 'pollen-mote';
      const size = 4 + Math.random() * 8;
      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${8 + Math.random() * 84}%`;
      mote.style.top = `${18 + Math.random() * 72}%`;
      mote.style.setProperty('--dur', `${12 + Math.random() * 14}s`);
      mote.style.setProperty('--delay', `${-Math.random() * 16}s`);
      mote.style.setProperty('--dx', `${(Math.random() * 44 - 12).toFixed(1)}px`);
      mote.style.setProperty('--dy', `${(-28 - Math.random() * 52).toFixed(1)}px`);
      mote.style.setProperty('--alpha', (0.35 + Math.random() * 0.5).toFixed(2));
      pollenLayer.appendChild(mote);
    }
  }

  seedPollen();

  /* ---------- Click-to-Plant Wildflowers (matching the meadow species!) ---------- */
  const FLOWER_TEMPLATES = {
    poppy: () => `
      <svg width="34" height="58" viewBox="0 0 34 58" fill="none">
        <path d="M17 57C16.6 46 15.8 34 17 21" stroke="#3c6b27" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M16.5 42C11.5 39 9 35 8 32C12 33 15 35.5 16.5 38" fill="#4f8232"/>
        <g transform="translate(17 18)">
          <circle cx="-6" cy="-2" r="7.5" fill="#e65336"/>
          <circle cx="6" cy="-2" r="7.5" fill="#dc4328"/>
          <circle cx="0" cy="-7" r="7.5" fill="#ef6746"/>
          <circle cx="0" cy="4" r="7" fill="#d33d24"/>
          <circle cx="0" cy="-1" r="4" fill="#2e1f1c"/>
          <circle cx="0" cy="-1" r="1.8" fill="#e9b949"/>
        </g>
      </svg>`,
    daisy: () => `
      <svg width="32" height="54" viewBox="0 0 32 54" fill="none">
        <path d="M16 53C15.5 42 16.8 32 16 20" stroke="#45732e" stroke-width="2" stroke-linecap="round"/>
        <path d="M16 39C20.5 36.5 23.5 33 24.5 30C20.5 31 17.5 33.5 16 36" fill="#578a3b"/>
        <g transform="translate(16 17)">
          <ellipse cx="0" cy="-8" rx="3.1" ry="6.5" fill="#fffdf8"/>
          <ellipse cx="0" cy="8" rx="3.1" ry="6.5" fill="#f7f2e8"/>
          <ellipse cx="-8" cy="0" rx="6.5" ry="3.1" fill="#fffdf8"/>
          <ellipse cx="8" cy="0" rx="6.5" ry="3.1" fill="#f7f2e8"/>
          <ellipse cx="-5.6" cy="-5.6" rx="5.8" ry="2.8" transform="rotate(45 -5.6 -5.6)" fill="#fffcf5"/>
          <ellipse cx="5.6" cy="-5.6" rx="5.8" ry="2.8" transform="rotate(-45 5.6 -5.6)" fill="#fffcf5"/>
          <ellipse cx="-5.6" cy="5.6" rx="5.8" ry="2.8" transform="rotate(-45 -5.6 5.6)" fill="#f9f4eb"/>
          <ellipse cx="5.6" cy="5.6" rx="5.8" ry="2.8" transform="rotate(45 5.6 5.6)" fill="#f9f4eb"/>
          <circle cx="0" cy="0" r="4.5" fill="#f2be22"/>
          <circle cx="-1" cy="-1" r="1.4" fill="#ffe17d"/>
        </g>
      </svg>`,
    buttercup: () => `
      <svg width="28" height="48" viewBox="0 0 28 48" fill="none">
        <path d="M14 47C14.5 38 13.5 28 14 18" stroke="#3f6e29" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M14 34C9.5 32 7 29 6.5 26C10 27 12.6 29.2 14 31.5" fill="#538636"/>
        <g transform="translate(14 15)">
          <circle cx="0" cy="-6" r="5.5" fill="#ffce26"/>
          <circle cx="5.7" cy="-1.8" r="5.5" fill="#f5be14"/>
          <circle cx="3.5" cy="4.8" r="5.5" fill="#ffcf2e"/>
          <circle cx="-3.5" cy="4.8" r="5.5" fill="#f4b912"/>
          <circle cx="-5.7" cy="-1.8" r="5.5" fill="#ffd43f"/>
          <circle cx="0" cy="0" r="3" fill="#c77d0b"/>
        </g>
      </svg>`,
    lupine: () => `
      <svg width="26" height="66" viewBox="0 0 26 66" fill="none">
        <path d="M13 65C13 48 13 30 13 10" stroke="#3b6728" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 52C8.5 49 6 45 5 41.5C9.5 42.5 11.8 45 13 48" fill="#4f8233"/>
        <ellipse cx="10" cy="36" rx="4.4" ry="3.2" fill="#825cb5"/>
        <ellipse cx="16" cy="34" rx="4.4" ry="3.2" fill="#926ec4"/>
        <ellipse cx="10.5" cy="29" rx="4.1" ry="3" fill="#9b78cc"/>
        <ellipse cx="15.5" cy="26.5" rx="4" ry="2.9" fill="#ab89da"/>
        <ellipse cx="11" cy="21.5" rx="3.7" ry="2.7" fill="#b494df"/>
        <ellipse cx="15" cy="18.5" rx="3.4" ry="2.5" fill="#c2a6e8"/>
        <ellipse cx="13" cy="13.5" rx="3" ry="2.4" fill="#d1b9f0"/>
        <ellipse cx="13" cy="9" rx="2" ry="2.6" fill="#e1cff7"/>
      </svg>`,
  };

  const FLOWER_TYPES = Object.keys(FLOWER_TEMPLATES);

  function updateBloomCounter() {
    const count = plantedBlooms.length;
    if (!bloomCountWrap || !bloomCountEl) return;
    bloomCountEl.textContent = String(count);
    bloomCountWrap.hidden = count === 0;
  }

  function releaseSkyWisps(x, y) {
    if (!pollenLayer || motionReduced) return;
    for (let i = 0; i < 4; i++) {
      const wisp = document.createElement('span');
      wisp.className = 'pollen-burst';
      const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.7;
      const dist = 24 + Math.random() * 44;
      wisp.style.left = `${x}px`;
      wisp.style.top = `${y}px`;
      wisp.style.setProperty('--bx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      wisp.style.setProperty('--by', `${(Math.sin(angle) * dist - 20).toFixed(1)}px`);
      pollenLayer.appendChild(wisp);
      setTimeout(() => wisp.remove(), 1900);
    }
  }

  function plantBloom(clientX, clientY) {
    if (!flowerLayer) return;

    const stageRect = stage.getBoundingClientRect();
    const x = clientX - stageRect.left;
    const y = clientY - stageRect.top;

        // Keep flowers strictly rooted inside the meadow grass (tighter bounds + scale on portrait phones)
    const artRect = artWrap.getBoundingClientRect();
    const isPortraitPhone = window.matchMedia('(max-width: 767px) and (orientation: portrait)').matches;
    const grassLine = artRect.top - stageRect.top + artRect.height * (isPortraitPhone ? 0.62 : 0.56);
    const maxY = isPortraitPhone
      ? artRect.bottom - stageRect.top - artRect.height * 0.08
      : stageRect.height;

    if (y < grassLine) {
      releaseSkyWisps(x, y);
      return;
    }
    if (y > maxY) {
      return;
    }

    const type = FLOWER_TYPES[Math.floor(Math.random() * FLOWER_TYPES.length)];
    const depth = Math.min(1, Math.max(0, (y - grassLine) / Math.max(40, maxY - grassLine)));
    const scale = isPortraitPhone ? 0.44 + depth * 0.24 : 0.68 + depth * 0.62;


    const bloom = document.createElement('div');
    bloom.className = 'planted-bloom';
    bloom.style.left = `${x}px`;
    bloom.style.top = `${y}px`;
    bloom.style.setProperty('--bloom-scale', scale.toFixed(2));
    bloom.style.setProperty('--sway-dur', `${(4 + Math.random() * 2.5).toFixed(1)}s`);
    bloom.style.setProperty('--sway-delay', `${(-Math.random() * 3).toFixed(1)}s`);
    bloom.innerHTML = FLOWER_TEMPLATES[type]();

    flowerLayer.appendChild(bloom);
    plantedBlooms.push(bloom);

    if (plantedBlooms.length > MAX_BLOOMS) {
      const oldest = plantedBlooms.shift();
      oldest.classList.add('is-fading');
      setTimeout(() => oldest.remove(), 460);
    }

    updateBloomCounter();
  }

  stage.addEventListener('click', (e) => {
    if (e.target.closest('a, button, header, nav, .hero-bottom-bar, .stage-dots, .mobile-nav')) {
      return;
    }
    plantBloom(e.clientX, e.clientY);
  });

  if (clearBloomsBtn) {
    clearBloomsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      plantedBlooms.forEach((bloom) => {
        bloom.classList.add('is-fading');
        setTimeout(() => bloom.remove(), 420);
      });
      plantedBlooms.length = 0;
      updateBloomCounter();
      announce('Planted wildflowers cleared.');
    });
  }
})();
