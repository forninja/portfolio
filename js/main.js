/* Axell Bravie Jesimiel — portfolio behaviour
   Smooth scrolling (Lenis) + scroll choreography (GSAP/ScrollTrigger).
   Everything degrades: without JS or with reduced motion the page is fully readable. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var loop = function (t) { lenis.raf(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  function goTo(target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 84;
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2 || !document.querySelector(id)) return;
      e.preventDefault();
      closeSheet();
      goTo(id);
      history.replaceState(null, '', id);
    });
  });

  /* ---------- top bar: stuck state, progress, active link ---------- */
  var bar = document.querySelector('.bar');
  var progress = document.querySelector('.progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    var y = window.pageYOffset;
    if (bar) bar.classList.toggle('is-stuck', y > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }
    var current = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= 140) current = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- mobile sheet ---------- */
  var burger = document.querySelector('.burger');
  var sheet = document.querySelector('.sheet');
  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var open = sheet.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && hasGsap && !reduced) {
        gsap.fromTo(sheet.querySelectorAll('a'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: .5, stagger: .05, ease: 'power3.out' });
      }
    });
    sheet.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeSheet); });
  }

  /* ---------- hero: one choreographed entrance ---------- */
  if (hasGsap && !reduced && document.querySelector('.hero')) {
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: .12 });
    tl.to('.hero h1 .line > span', { y: '0%', duration: 1.05, stagger: .085 })
      .from('.kicker', { opacity: 0, x: -14, duration: .6 }, .15)
      .from('.kicker s', { scaleX: 0, transformOrigin: '0 50%', duration: .7 }, .2)
      .to('.hero .portrait figure', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut' }, .3)
      .to('.hero .portrait .plate', { opacity: 1, scale: 1, duration: .8 }, .55)
      .from('.hero-sub', { opacity: 0, y: 16, duration: .7 }, .6)
      .from('.hero-cta > *', { opacity: 0, y: 16, duration: .6, stagger: .08 }, .7)
      .from('.ticker div', { opacity: 0, y: 18, duration: .6, stagger: .07 }, .8);

    gsap.to('.hero .portrait', {
      y: -46, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 }
    });
  }

  /* ---------- scroll reveals ---------- */
  if (hasGsap && !reduced) {
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });

    gsap.utils.toArray('[data-stagger]').forEach(function (group) {
      gsap.from(group.children, {
        opacity: 0, y: 24, duration: .7, ease: 'power3.out', stagger: .07,
        scrollTrigger: { trigger: group, start: 'top 85%', once: true }
      });
    });

    /* timeline line draws as you pass it */
    var fill = document.querySelector('.rail-fill');
    if (fill) {
      gsap.to(fill, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.rail', start: 'top 70%', end: 'bottom 75%', scrub: .5 }
      });
    }

    /* photos drift inside their frame */
    gsap.utils.toArray('.quest-pic img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -3.5 }, {
        yPercent: 3.5, ease: 'none',
        scrollTrigger: { trigger: img.closest('.quest'), start: 'top bottom', end: 'bottom top', scrub: .6 }
      });
    });
  }

  /* ---------- counters ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var end = parseFloat(el.dataset.count);
    var dp = parseInt(el.dataset.dp || '0', 10);
    var pre = el.dataset.pre || '';
    var post = el.dataset.post || '';
    if (reduced || !hasGsap) {
      el.textContent = pre + end.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }) + post;
      return;
    }
    var o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 1.5, ease: 'power2.out',
      onUpdate: function () {
        el.textContent = pre + o.v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }) + post;
      }
    });
  }
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); } });
      }, { threshold: .4 });
      counters.forEach(function (el) { io.observe(el); });
    } else counters.forEach(runCounter);
  }

  /* ---------- capability accordion ---------- */
  document.querySelectorAll('.cap').forEach(function (cap) {
    var btn = cap.querySelector('button');
    var body = cap.querySelector('.body');
    if (!btn || !body) return;
    btn.addEventListener('click', function () {
      var open = cap.classList.contains('is-open');
      document.querySelectorAll('.cap.is-open').forEach(function (other) {
        if (other === cap) return;
        other.classList.remove('is-open');
        other.querySelector('button').setAttribute('aria-expanded', 'false');
        slide(other.querySelector('.body'), false);
      });
      cap.classList.toggle('is-open', !open);
      btn.setAttribute('aria-expanded', !open ? 'true' : 'false');
      slide(body, !open);
    });
  });
  function slide(body, open) {
    var inner = body.firstElementChild;
    var h = inner ? inner.offsetHeight : 0;
    if (reduced || !hasGsap) { body.style.height = open ? 'auto' : '0px'; return; }
    gsap.to(body, {
      height: open ? h : 0, duration: .5, ease: 'power3.inOut',
      onComplete: function () {
        if (open) body.style.height = 'auto';
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }
    });
  }

  /* ---------- copy to clipboard ---------- */
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text)
        .then(function () { return true; })
        .catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function selectNode(el) {
    if (!el) return;
    try {
      var r = document.createRange();
      r.selectNodeContents(el);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    } catch (e) {}
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var state = btn.querySelector('.state');
    var idle = state ? state.textContent : '';
    var timer;
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(function (ok) {
        if (!ok) selectNode(btn.querySelector('b'));
        if (!state) return;
        clearTimeout(timer);
        state.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        btn.classList.toggle('is-done', ok);
        btn.classList.toggle('is-manual', !ok);
        timer = setTimeout(function () {
          state.textContent = idle;
          btn.classList.remove('is-done', 'is-manual');
        }, 2400);
      });
    });
  });

  /* ---------- lightbox ---------- */
  var box = document.querySelector('.lightbox');
  if (box) {
    var boxImg = box.querySelector('img');
    var boxCap = box.querySelector('figcaption');
    var opener = null;
    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () {
        var img = shot.querySelector('img');
        var cap = shot.querySelector('figcaption');
        opener = shot;
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = cap ? cap.textContent : img.alt;
        box.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (lenis) lenis.stop();
        box.querySelector('.close').focus();
        if (hasGsap && !reduced) {
          gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: .3 });
          gsap.fromTo(boxImg, { scale: .96, y: 12 }, { scale: 1, y: 0, duration: .5, ease: 'power3.out' });
        }
      });
    });
    function closeBox() {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lenis) lenis.start();
      if (opener) { opener.focus(); opener = null; }
    }
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.close')) closeBox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box.classList.contains('is-open')) closeBox();
    });
  }

  /* keep triggers honest once images have arrived */
  window.addEventListener('load', function () {
    if (hasGsap) ScrollTrigger.refresh();
    onScroll();
  });
})();
