/* ===================================================================
   ADDERE HIGIENE — interações
   Menu mobile · header sticky · scroll-spy · reveal · carrossel · tabs
   =================================================================== */
(function () {
  'use strict';
  var body = document.body;

  /* ---------- Header: sombra ao rolar ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');
  function closeMenu() {
    body.classList.remove('menu-open');
    if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir menu'); }
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
  }
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
  }
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Scroll-spy (link ativo conforme a seção) ---------- */
  var spyMap = [];
  document.querySelectorAll('.nav__link[href^="#"]').forEach(function (link) {
    var sec = document.querySelector(link.getAttribute('href'));
    if (sec) spyMap.push({ link: link, sec: sec });
  });
  if (spyMap.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        spyMap.forEach(function (m) { m.link.classList.toggle('is-active', m.sec === en.target); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyMap.forEach(function (m) { spy.observe(m.sec); });
  }

  /* ---------- Carrossel de produtos (mobile) ---------- */
  var track = document.getElementById('prodTrack');
  document.querySelectorAll('.carousel__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!track) return;
      var card = track.querySelector('.product');
      var step = card ? card.getBoundingClientRect().width + 18 : 240;
      track.scrollBy({ left: step * parseInt(btn.dataset.dir, 10), behavior: 'smooth' });
    });
  });

  /* ---------- Tabs de ambiente ---------- */
  var tabs = document.querySelectorAll('.amb-tab');
  var chip = document.getElementById('ambChip');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      if (chip) {
        chip.style.opacity = '0';
        setTimeout(function () {
          chip.childNodes[chip.childNodes.length - 1].textContent = ' ' + tab.textContent;
          chip.style.opacity = '1';
        }, 180);
      }
    });
  });

  /* ---------- Marquee fantasma: duplica o grupo p/ loop contínuo ---------- */
  var mq = document.getElementById('marqueeTrack');
  if (mq) {
    var originals = Array.prototype.slice.call(mq.children);
    originals.forEach(function (node) {
      var clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      mq.appendChild(clone);
    });
  }

  /* ---------- Ano dinâmico (se necessário no futuro) ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
