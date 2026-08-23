/**
 * Pixel Dissolve Preloader — vanilla JS port
 * Lightweight replacement for the laggy UnicornStudio preloader.
 * Shows a branded loading screen, then dissolves into pixels to reveal the page.
 */
(function () {
  'use strict';

  const MAX_PIXELS = 220;
  const PIXEL_SIZE = 64;        // px
  const TOTAL_DURATION = 1800;  // ms for the full dissolve
  const PIXEL_DURATION = 500;   // ms per individual pixel
  const SHOW_DELAY = 2200;      // ms before dissolve starts

  // Easing — same feel as the React component (cubic-bezier(0.22, 1, 0.36, 1))
  const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

  // Pattern: distance from center, normalized 0..1
  function getOffset(col, row, cols, rows) {
    const x = cols <= 1 ? 0.5 : col / (cols - 1);
    const y = rows <= 1 ? 0.5 : row / (rows - 1);
    const distFromCenter = Math.hypot(x - 0.5, y - 0.5) / Math.SQRT1_2;
    // Mix with a bit of randomness so it doesn't feel perfectly symmetric
    const random = Math.sin((row * cols + col) * 127.1 + 311.7) * 43758.5453 % 1;
    return distFromCenter * 0.7 + Math.abs(random) * 0.3;
  }

  function buildPixelGrid() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return null;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Calculate grid dimensions, capped at MAX_PIXELS
    let size = PIXEL_SIZE;
    let cols = Math.max(1, Math.ceil(width / size));
    let rows = Math.max(1, Math.ceil(height / size));

    if (cols * rows > MAX_PIXELS) {
      size = Math.ceil(size * Math.sqrt((cols * rows) / MAX_PIXELS));
      cols = Math.max(1, Math.ceil(width / size));
      rows = Math.max(1, Math.ceil(height / size));
    }

    const stride = size;
    const originX = (width - cols * stride) / 2;
    const originY = (height - rows * stride) / 2;

    // Create the grid container
    const grid = document.createElement('div');
    grid.className = 'preloader-pixel-grid';

    const pixels = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const offset = getOffset(c, r, cols, rows);
        const left = originX + c * stride;
        const top = originY + r * stride;

        const pixel = document.createElement('div');
        pixel.className = 'preloader-pixel';
        pixel.style.cssText = `
          left: ${left}px;
          top: ${top}px;
          width: ${size}px;
          height: ${size}px;
        `;

        const inner = document.createElement('div');
        inner.className = 'preloader-pixel-inner';
        // Slight color variation around brand forest green #2E382E (hsl(120, 10%, 20%))
        const lightShift = Math.round(((r * cols + c) * 7) % 10 - 5);
        const lightness = 20 + lightShift;
        inner.style.cssText = `
          position: absolute;
          inset: 0;
          background: hsl(120, 10%, ${lightness}%);
        `;
        pixel.appendChild(inner);
        grid.appendChild(pixel);

        pixels.push({ el: pixel, inner, offset });
      }
    }

    return { grid, pixels, size };
  }

  function runDissolve() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Build the pixel grid
    const result = buildPixelGrid();
    if (!result) return;

    const { grid, pixels, size } = result;

    // Hide the loading screen, reveal the pixel grid on top
    const screen = preloader.querySelector('.preloader-screen');
    if (screen) screen.style.display = 'none';

    // Change preloader bg to transparent so main content shows through as pixels dissolve
    preloader.style.background = 'transparent';
    preloader.appendChild(grid);

    // Calculate timing
    const spread = Math.max(200, TOTAL_DURATION - PIXEL_DURATION);
    const animations = [];

    pixels.forEach(({ el, inner, offset }) => {
      const delay = offset * spread;
      const originX = size / 2;
      const originY = size / 2;
      inner.style.transformOrigin = `${originX}px ${originY}px`;

      // Animate the pixel: scale(1) + rotate(0) → scale(0) + rotate(90deg)
      const anim = inner.animate([
        { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'scale(0) rotate(90deg)', opacity: 0 }
      ], {
        duration: PIXEL_DURATION,
        delay: delay,
        easing: EASING,
        fill: 'forwards'
      });
      animations.push(anim);
    });

    // After all animations finish, remove the preloader from DOM
    const lastDelay = pixels.length > 0 ? Math.max(...pixels.map(p => p.offset)) * spread : 0;
    const totalWait = lastDelay + PIXEL_DURATION + 100;

    setTimeout(() => {
      animations.forEach(a => { try { a.cancel(); } catch (e) {} });
      preloader.remove();
      // Trigger main content fade-in
      const mainContent = document.querySelector('.main-content');
      const container = document.querySelector('.container');
      if (mainContent) mainContent.classList.add('show');
      if (container) container.classList.add('fade-in-active');
      // Restart typing animations
      if (typeof restartTypingAnimations === 'function') {
        restartTypingAnimations();
      }
    }, totalWait);
  }

  // Create floating particles for the loading screen
  function addParticles() {
    const screen = document.querySelector('.preloader-screen');
    if (!screen) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'preloader-particles';

    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'preloader-particle';
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${4 + Math.random() * 4}s`;
      p.style.animationDelay = `${Math.random() * 3}s`;
      p.style.width = p.style.height = `${2 + Math.random() * 4}px`;
      particlesContainer.appendChild(p);
    }

    screen.insertBefore(particlesContainer, screen.firstChild);
  }

  // Init
  function init() {
    addParticles();

    // If preloader was already shown this session, skip it
    if (sessionStorage.getItem('preloaderShown')) {
      const preloader = document.getElementById('preloader');
      if (preloader) preloader.remove();
      const mainContent = document.querySelector('.main-content');
      const container = document.querySelector('.container');
      if (mainContent) mainContent.classList.add('show');
      if (container) container.classList.add('fade-in-active');
      return;
    }

    // Start dissolve after delay
    setTimeout(() => {
      runDissolve();
      sessionStorage.setItem('preloaderShown', 'true');
    }, SHOW_DELAY);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
