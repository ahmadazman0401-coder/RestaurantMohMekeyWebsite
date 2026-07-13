(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.site-nav a');
  const menuFilters = document.querySelectorAll('.menu-filter');
  const menuItems = document.querySelectorAll('.menu-item');
  const reservationForm = document.getElementById('reservation-form');
  const reservationDate = document.getElementById('reservation-date');
  const toast = document.getElementById('toast');
  const backToTop = document.getElementById('back-to-top');
  let toastTimer;

  function setHeaderState() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }

  function closeNavigation() {
    nav.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-open');
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  navToggle.addEventListener('click', () => {
    const willOpen = !nav.classList.contains('open');
    nav.classList.toggle('open', willOpen);
    navToggle.classList.toggle('active', willOpen);
    navToggle.setAttribute('aria-expanded', String(willOpen));
    navToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('nav-open', willOpen);
  });

  navLinks.forEach(link => link.addEventListener('click', closeNavigation));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) closeNavigation();
  });

  backToTop.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  menuFilters.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      menuFilters.forEach(item => item.classList.toggle('active', item === button));
      menuItems.forEach(item => {
        item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
      });
    });
  });

  if (reservationDate) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().split('T')[0];
    reservationDate.min = localDate;
  }

  reservationForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('guest-name').value.trim().split(' ')[0];
    showToast(`Thank you${name ? `, ${name}` : ''}! Your table request has been received.`);
    reservationForm.reset();
    if (reservationDate) reservationDate.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString().split('T')[0];
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }
})();
