const body = document.body;
const focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled])';

function setScrollLock(lock) {
  body.classList.toggle('lock-scroll', lock);
}

function trapFocus(container, event) {
  if (event.key !== 'Tab') return;
  const nodes = [...container.querySelectorAll(focusableSelectors)];
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

const languageBlocks = document.querySelectorAll('.language');
languageBlocks.forEach((block) => {
  const toggle = block.querySelector('.lang-toggle');
  const menu = block.querySelector('.lang-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
});
document.addEventListener('click', (e) => {
  if (e.target.closest('.language')) return;
  languageBlocks.forEach((block) => {
    const toggle = block.querySelector('.lang-toggle');
    const menu = block.querySelector('.lang-menu');
    if (toggle && menu) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});

const drawer = document.querySelector('.mobile-drawer');
const openMenuBtn = document.querySelector('.menu-btn');
const closeMenuBtn = document.querySelector('.drawer-close');
let lastFocus = null;

function closeDrawer() {
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  setScrollLock(false);
  if (lastFocus) lastFocus.focus();
}
function openDrawer() {
  if (!drawer) return;
  lastFocus = document.activeElement;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  setScrollLock(true);
  const first = drawer.querySelector(focusableSelectors);
  if (first) first.focus();
}
if (openMenuBtn) openMenuBtn.addEventListener('click', openDrawer);
if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeDrawer);
if (drawer) {
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });
  drawer.addEventListener('keydown', (e) => trapFocus(drawer, e));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closeModal();
  }
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    faqItems.forEach((el) => el.classList.remove('open'));
    item.classList.add('open');
  });
});

const modal = document.querySelector('#privacyModal');
const modalOpen = document.querySelectorAll('[data-open-privacy]');
const modalClose = document.querySelectorAll('[data-close-privacy]');

function openModal() {
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setScrollLock(true);
  const first = modal.querySelector(focusableSelectors);
  if (first) first.focus();
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  setScrollLock(false);
  if (lastFocus) lastFocus.focus();
}
modalOpen.forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
modalClose.forEach((el) => el.addEventListener('click', closeModal));
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  modal.addEventListener('keydown', (e) => trapFocus(modal, e));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.opacity = '1';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section .card, .section .glass-panel').forEach((el) => {
  el.style.transform = 'translateY(12px)';
  el.style.opacity = '0';
  el.style.transition = 'transform .45s ease, opacity .45s ease';
  observer.observe(el);
});
