const yearTarget = document.querySelector('[data-year]');
const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const typewriterTarget = document.querySelector('[data-typewriter]');

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 8);
};

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typewriterTarget && !prefersReducedMotion) {
  const fullText = typewriterTarget.dataset.typewriter || typewriterTarget.textContent.trim();
  let index = 0;

  typewriterTarget.setAttribute('aria-label', fullText);
  typewriterTarget.textContent = '';

  const typeNextCharacter = () => {
    index += 1;
    typewriterTarget.textContent = fullText.slice(0, index);

    if (index >= fullText.length) {
      typewriterTarget.classList.add('is-done');
      return;
    }

    const currentCharacter = fullText[index - 1];
    const delay = currentCharacter === ',' ? 120 : currentCharacter === ' ' ? 28 : 34;
    window.setTimeout(typeNextCharacter, delay);
  };

  window.setTimeout(typeNextCharacter, 320);
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  });

  navMenu.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  });
}
