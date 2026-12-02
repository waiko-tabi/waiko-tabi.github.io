const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const form = document.querySelector('.newsletter-form');
const success = document.querySelector('.form-success');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = form.querySelector('input');
  if (!email.value.trim()) return;
  success.hidden = false;
  form.querySelector('.form-note').hidden = true;
  email.value = '';
});
