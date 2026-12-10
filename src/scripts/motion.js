const REVEAL_SELECTOR = '[data-reveal]';
const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 8;
const MENU_CLOSE_MS = 340;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let revealObserver;
let revealFallback;
let observerFired = false;
let menuCloseTimer;

function updateFocusedHeight() {
  const main = document.querySelector('main[id]');
  if (!main) return;
  const height = main.offsetHeight - main.offsetTop;
  document.documentElement.style.setProperty(
    '--lula-content-focused-height',
    Math.max(height, 0) + 'px',
  );
}

function setRevealDelays() {
  document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
    const parent = element.parentElement;
    if (!parent) return;
    const siblings = Array.from(parent.children).filter((child) =>
      child.hasAttribute('data-reveal'),
    );
    const index = Math.min(siblings.indexOf(element), MAX_STAGGER_STEPS);
    element.style.setProperty('--lula-reveal-delay', index * STAGGER_MS + 'ms');
  });
}

function setupReveals() {
  const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
  if (!elements.length) return;

  setRevealDelays();
  revealObserver?.disconnect();
  window.clearTimeout(revealFallback);
  observerFired = false;

  if (reduceMotion.matches) {
    elements.forEach((element) => element.classList.add('is-revealed'));
    return;
  }

  // Reveal what the visitor already sees, without waiting for the observer.
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  elements.forEach((element) => {
    const { top, bottom } = element.getBoundingClientRect();
    if (top < viewportHeight && bottom > 0) {
      element.classList.add('is-revealed');
    }
  });

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-revealed'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      observerFired = true;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
  );

  elements.forEach((element) => {
    if (element.classList.contains('is-revealed')) return;
    revealObserver.observe(element);
  });

  // Safety net: never leave content hidden if the observer stays silent.
  revealFallback = window.setTimeout(() => {
    if (observerFired) return;
    document
      .querySelectorAll(REVEAL_SELECTOR)
      .forEach((element) => element.classList.add('is-revealed'));
  }, 1200);
}

function setMenuIndexes() {
  document
    .querySelectorAll('.lula-projects .lula-content-list__item')
    .forEach((item, index) => {
      item.style.setProperty('--lula-item-index', String(index));
    });
}

function openMenu(event) {
  event.preventDefault();
  const wrap = document.getElementById('wrap-wrap');
  const overlay = document.getElementById('lula-projects');
  const openButton = document.getElementById('open-projects-menu');
  const closeButton = document.getElementById('close-projects');
  if (!wrap || !overlay) return;

  window.clearTimeout(menuCloseTimer);
  overlay.classList.remove('is-closing');
  setMenuIndexes();
  wrap.classList.add('lula-projects-active');
  wrap.classList.remove('light-grid');
  wrap.classList.add('dark-grid');
  overlay.classList.add('show-projects');
  openButton?.setAttribute('aria-expanded', 'true');
  closeButton?.focus();
}

function closeMenu() {
  const wrap = document.getElementById('wrap-wrap');
  const overlay = document.getElementById('lula-projects');
  const openButton = document.getElementById('open-projects-menu');
  if (!overlay?.classList.contains('show-projects')) return;

  overlay.classList.add('is-closing');
  wrap?.classList.remove('lula-projects-active');
  openButton?.setAttribute('aria-expanded', 'false');
  openButton?.focus();

  window.clearTimeout(menuCloseTimer);
  menuCloseTimer = window.setTimeout(
    () => overlay.classList.remove('show-projects', 'is-closing'),
    reduceMotion.matches ? 0 : MENU_CLOSE_MS,
  );
}

function init() {
  document.documentElement.classList.add('js-motion');
  setupReveals();
  setMenuIndexes();
  updateFocusedHeight();
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (target.closest('#open-projects-menu')) {
    openMenu(event);
  } else if (target.closest('#close-projects')) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

let resizeFrame;
window.addEventListener('resize', () => {
  window.cancelAnimationFrame(resizeFrame);
  resizeFrame = window.requestAnimationFrame(updateFocusedHeight);
});

document.addEventListener('astro:page-load', init);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
