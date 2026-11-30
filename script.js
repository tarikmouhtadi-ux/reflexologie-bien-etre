const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const header = menuToggle?.closest('.site-header');

if (menuToggle && nav && header) {
  const compactHeader = window.matchMedia('(max-width: 1000px)');
  const isOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';

  function setMenuOpen(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  menuToggle.addEventListener('click', () => setMenuOpen(!isOpen()));

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  header.addEventListener('focusout', (event) => {
    if (isOpen() && !header.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !isOpen() || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const href = link.getAttribute('href');
    if (href?.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    setMenuOpen(false);
  });

  compactHeader.addEventListener('change', () => {
    if (compactHeader.matches && nav.contains(document.activeElement)) {
      menuToggle.focus();
    }
    if (!compactHeader.matches && document.activeElement === menuToggle) {
      nav.querySelector('a')?.focus();
    }
    setMenuOpen(false);
  });

  header.classList.add('nav-ready');
}
