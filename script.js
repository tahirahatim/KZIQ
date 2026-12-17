document.documentElement.classList.add('js-ready');

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

function closeMenu() {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.hidden = true;
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('img[data-fallback]').forEach((image) => {
  image.addEventListener('error', () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = 'true';
    image.src = image.dataset.fallback;
  });
});

document.querySelectorAll('.service-detail, .blog-card, .team-card, .contact-detail-grid > div, .capability-columns > div').forEach((item) => item.setAttribute('data-reveal', ''));
document.querySelectorAll('.archive-card figure img, .feature-image img').forEach((image) => image.setAttribute('data-parallax', '0.035'));
const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const parallaxItems = [...document.querySelectorAll('[data-parallax]')];
if (parallaxItems.length && !reduceMotion) {
  let frame = 0;
  const updateParallax = () => {
    frame = 0;
    const viewportMid = window.innerHeight * 0.5;
    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const amount = Number(item.dataset.parallax) || 0.1;
      const offset = (rect.top + rect.height * 0.5 - viewportMid) * amount * -1;
      item.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
    });
  };
  const requestParallax = () => {
    if (!frame) frame = window.requestAnimationFrame(updateParallax);
  };
  window.addEventListener('scroll', requestParallax, { passive: true });
  window.addEventListener('resize', requestParallax, { passive: true });
  requestParallax();
}

const cursor = document.querySelector('.cursor');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (cursor && finePointer && !reduceMotion) {
  document.body.classList.add('cursor-visible');
  const cursorText = cursor.querySelector('span');
  window.addEventListener('pointermove', (event) => {
    cursor.style.setProperty('--cursor-x', `${event.clientX}px`);
    cursor.style.setProperty('--cursor-y', `${event.clientY}px`);
  }, { passive: true });
  document.querySelectorAll('a, button, [data-cursor]').forEach((target) => {
    target.addEventListener('pointerenter', () => {
      const label = target.dataset.cursor || (target.matches('a') ? 'OPEN' : 'GO');
      cursorText.textContent = label;
      document.body.classList.add('cursor-hover');
    });
    target.addEventListener('pointerleave', () => document.body.classList.remove('cursor-hover'));
  });
}

if (reduceMotion) {
  document.querySelectorAll('[data-static-src]').forEach((image) => {
    image.src = image.dataset.staticSrc;
  });
}

const currentPage = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
document.querySelectorAll('.nav a, .mobile-menu a').forEach((link) => {
  const page = new URL(link.href, window.location.href).pathname.split('/').filter(Boolean).pop() || 'index.html';
  if (page === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});
