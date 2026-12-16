const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');

const portfolioImages = window.KZIQPortfolioImages || {};
document.querySelectorAll('img[data-asset]').forEach((image) => {
  const content = portfolioImages[image.dataset.asset];
  if (content) image.src = `data:image/webp;base64,${content}`;
});

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu.hidden = open;
});

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  });
});
