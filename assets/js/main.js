/* A1 Fitness — motion + interactions (own code).
   Preloader count, SplitType random-char fade,
   bonus scatter, marquee (CSS), Swiper bonuses, class hover, circle CTA. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasSplit = typeof window.SplitType !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);
  if (!hasGsap || !hasSplit) document.documentElement.classList.add('no-anim');

  /* ---------- 0. Preloader: 0 -> 100 in 3s, then collapse. Failsafe at 6s. ---------- */
  var pre = $('#preloader'), preCount = $('#preCount'), heroLine = $('#heroLine');
  var preDone = false;
  function finishPreloader() {
    if (preDone) return; preDone = true;
    if (pre) { pre.classList.add('done'); }
    setTimeout(function () { if (pre) pre.classList.add('collapse'); }, 600);
    setTimeout(function () {
      if (pre) pre.classList.add('gone');
      if (heroLine) heroLine.classList.add('grown');
    }, 1400);
  }
  // Failsafe: preloader exits even if a script fails.
  setTimeout(finishPreloader, 6000);
  if (pre && preCount) {
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 3000, 1);
      preCount.textContent = Math.round(p * 100);
      if (p < 1 && !preDone) requestAnimationFrame(tick);
      else setTimeout(finishPreloader, 200);
    }
    requestAnimationFrame(tick);
  } else {
    finishPreloader();
  }

  /* ---------- 1. Header: top only, hide on scroll down ---------- */
  var head = $('#siteHead'), lastY = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    if (head) head.classList.toggle('hidden', y > 120 && y > lastY);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = $('#menuToggle'), mMenu = $('#mobileMenu');
  if (toggle && mMenu) {
    function closeMenu() {
      mMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
      toggle.textContent = '[+]';
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      var open = mMenu.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.textContent = open ? '[-]' : '[+]';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', mMenu).forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* ---------- 2. SplitType random-char fade (settles readable at rest) ---------- */
  if (hasGsap && hasSplit && hasST) {
    $$('[data-split]').forEach(function (el) {
      var split = new SplitType(el, { types: 'words, chars' }); /* words wrapped so a word (e.g. HYDERABAD) never splits mid-word */
      var chars = split.chars || [];
      if (!chars.length) { el.style.opacity = 1; return; }
      el.style.opacity = 1;
      gsap.fromTo(chars, { opacity: 0 }, {
        opacity: 1, duration: 0.05, ease: 'power1.out',
        stagger: { amount: 0.4, from: 'random' },
        scrollTrigger: { trigger: el, start: 'top 60%', toggleActions: 'play none none reset' }
      });
    });

    /* About head slide-in (reference moves +9.3em right; we slide in from the left
       instead so "BEST BENEFITS" never clips at the right edge — origin defect). */
    gsap.fromTo('.about-head', { x: '-4em', opacity: 0 }, {
      x: '0em', opacity: 1, duration: 1.2, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.sec-about', start: 'top 70%' }
    });
    /* Star rotates -90deg on scroll into view. */
    gsap.to('#aboutStar', {
      rotation: -90, duration: 1, ease: 'sine.inOut',
      scrollTrigger: { trigger: '.sec-about', start: 'top 70%' }
    });
    /* Circle CTA scales 0 -> 1 on scroll into view. */
    $$('.btn-circle').forEach(function (btn) {
      gsap.from(btn, {
        scale: 0, duration: 1, ease: 'sine.in',
        transformOrigin: 'center',
        scrollTrigger: { trigger: btn, start: 'top 85%' }
      });
    });
    /* Bonus scatter: cards start pre-rotated, fly apart diagonally on scroll in.
       Reference translate %s are of the element and would throw cards off-screen
       in this layout, so they are applied at 1/10 scale; rotations are exact. */
    $$('.bonus-card').forEach(function (card) {
      var rot = parseFloat(card.dataset.rot || 0);
      var tx = parseFloat(card.dataset.tx || 0) / 10;
      var ty = parseFloat(card.dataset.ty || 0) / 10;
      var rf = parseFloat(card.dataset.rf || 0);
      gsap.set(card, { rotation: rot });
      gsap.to(card, {
        xPercent: tx, yPercent: ty, rotation: rf, duration: 0.3, ease: 'quad.out',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      });
    });
  }

  /* ---------- Classes: big line grows on scroll into view ---------- */
  var cLine = $('#classesLine');
  if (cLine) {
    if (hasST) {
      ScrollTrigger.create({
        trigger: cLine, start: 'top 85%',
        onEnter: function () { cLine.classList.add('grown'); }
      });
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { cLine.classList.add('grown'); io.disconnect(); } });
      }, { threshold: 0.2 });
      io.observe(cLine);
    } else { cLine.classList.add('grown'); }
  }

  /* ---------- Classes: hover photo in fixed left column; tap toggles on touch ---------- */
  var photoImg = $('#classPhotoImg');
  $$('.class-row').forEach(function (row) {
    var src = row.dataset.photo;
    function show() {
      if (photoImg && src && photoImg.getAttribute('src') !== src) {
        photoImg.style.opacity = 0;
        var swap = function () { photoImg.setAttribute('src', src); photoImg.style.opacity = 1; };
        setTimeout(swap, 120);
      }
    }
    row.addEventListener('mouseenter', show);
    row.addEventListener('focus', show);
    row.addEventListener('click', function () {
      row.classList.toggle('open');
      show();
    });
  });

  /* ---------- Bonuses: Swiper ---------- */
  if (typeof window.Swiper !== 'undefined') {
    new Swiper('.case-slider', {
      slidesPerView: 3,
      spaceBetween: 0,
      grabCursor: true,
      keyboard: { enabled: true, onlyInViewport: false },
      /* no navigation arrows: all 4 cards visible at desktop, arrows were dead */
      breakpoints: {
        320: { slidesPerView: 1.125 },
        480: { slidesPerView: 1.5 },
        640: { slidesPerView: 2.25 },
        1024: { slidesPerView: 4 }
      }
    });
  }

  /* ---------- CTA form: front-end only ---------- */
  var form = $('#joinForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      var phone = form.querySelector('[name="phone"]').value.replace(/\D/g, '');
      var ok = name.length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && phone.length >= 10;
      var err = $('#formError'), suc = $('#formSuccess');
      if (!ok) {
        if (err) err.hidden = false;
        if (suc) suc.hidden = true;
        return;
      }
      if (err) err.hidden = true;
      if (suc) suc.hidden = false;
      form.querySelectorAll('input').forEach(function (i) { i.disabled = true; });
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
    });
  }

  /* ---------- Back to top ---------- */
  var toTop = $('#toTop');
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Videos: re-trigger play on any tap (low-power-mode fallback) ---------- */
  function kickVideos() {
    $$('video').forEach(function (v) {
      if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  document.body.addEventListener('click', kickVideos);
  document.body.addEventListener('touchstart', kickVideos, { passive: true });
})();
