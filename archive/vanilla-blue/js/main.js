/* =========================================================
   Yash Bhimani | Portfolio: main.js
   Vanilla JS, no dependencies. Every effect respects prefers-reduced-motion.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Page ready (short loader) ---------- */
  var ready = function () { root.classList.add('is-ready'); };
  if (reduceMotion) ready();
  else setTimeout(ready, 650); // matches loader bar; never blocks longer

  /* ---------- Navigation ---------- */
  var header = $('.site-header');
  var menu = $('#nav-menu');
  var toggle = $('.nav-toggle');
  var links = $$('.nav-links a');
  var indicator = $('.nav-indicator');
  var mqDesktop = window.matchMedia('(min-width: 1024px)');

  $$('.nav-links li, .nav-resume', menu).forEach(function (el, i) { el.style.setProperty('--i', i); });

  var isOpen = function () { return menu.classList.contains('open'); };
  var focusables = function () {
    return [toggle].concat($$('a[href]', menu));
  };

  function openMenu() {
    menu.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('menu-open');
  }
  function closeMenu(focusToggle) {
    if (!isOpen()) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
    if (focusToggle) toggle.focus();
  }

  toggle.addEventListener('click', function () { isOpen() ? closeMenu(false) : openMenu(); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { closeMenu(false); }); });

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { closeMenu(true); return; }
    if (e.key === 'Tab') {
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var onBp = function (e) { if (e.matches) closeMenu(false); moveIndicator(); };
  mqDesktop.addEventListener ? mqDesktop.addEventListener('change', onBp) : mqDesktop.addListener(onBp);

  // Sliding active indicator (desktop)
  var activeLink = null;
  function moveIndicator() {
    if (!indicator) return;
    if (!activeLink || !mqDesktop.matches) { indicator.classList.remove('on'); return; }
    var li = activeLink.parentElement;
    indicator.style.width = li.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + (li.offsetLeft - 4) + 'px)';
    indicator.style.left = '4px';
    indicator.classList.add('on');
  }
  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) { a.setAttribute('aria-current', 'location'); activeLink = a; }
      else a.removeAttribute('aria-current');
    });
    moveIndicator();
  }
  window.addEventListener('resize', moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

  if (hasIO) {
    var navTargets = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    navTargets.forEach(function (s) { spy.observe(s); });
    // Sections not in the nav (approach, education) keep the previous link active.
  }

  /* ---------- Scroll-driven: header blur + timeline progress ---------- */
  var timeline = $('.timeline');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
      if (timeline) {
        var r = timeline.getBoundingClientRect();
        var start = window.innerHeight * 0.75;
        var p = (start - r.top) / (r.height || 1);
        timeline.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Hero mouse interaction (desktop, motion allowed) ---------- */
  var hero = $('.hero');
  if (hero && finePointer && !reduceMotion) {
    var raf = null;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var b = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
        hero.style.setProperty('--my', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
        raf = null;
      });
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--mx', 0);
      hero.style.setProperty('--my', 0);
    });
  }

  // Pause the SVG packet animation when reduced motion is requested
  var archSvg = $('.arch-svg');
  if (archSvg && reduceMotion && archSvg.pauseAnimations) archSvg.pauseAnimations();

  /* ---------- Tech icons, level labels, stagger ---------- */
  var DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
  var GLYPH = '<svg class="icon tech-glyph" aria-hidden="true"><use href="#i-terminal"/></svg>';
  var LEVELS = { pro: 'Professional', working: 'Working knowledge', exposure: 'Exposure' };

  $$('.skill-cat').forEach(function (cat) {
    $$('.tech', cat).forEach(function (tech, i) {
      tech.style.setProperty('--i', i);
      var key = tech.getAttribute('data-icon');
      if (key) {
        var img = new Image(26, 26);
        img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        img.src = DEVICON + key + '.svg';
        if (tech.hasAttribute('data-invert')) img.className = 'invert';
        img.addEventListener('error', function () { img.insertAdjacentHTML('afterend', GLYPH); img.remove(); });
        tech.insertBefore(img, tech.firstChild);
      } else {
        tech.insertAdjacentHTML('afterbegin', GLYPH);
      }
      var lvl = tech.getAttribute('data-level');
      if (LEVELS[lvl]) {
        tech.insertAdjacentHTML('beforeend',
          '<span class="lvl lvl-' + lvl + '" title="' + LEVELS[lvl] + '" aria-hidden="true"></span>' +
          '<span class="sr-only">, ' + LEVELS[lvl] + '</span>');
      }
    });
  });

  /* ---------- Stats (real data only) ---------- */
  var techCount = $('[data-tech-count]');
  if (techCount) {
    var n = $$('#expertise .tech').length;
    techCount.setAttribute('data-count', n);
    techCount.textContent = n;
  }

  var exp = $('[data-exp-since]');
  if (exp) {
    var parts = exp.getAttribute('data-exp-since').split('-');
    var now = new Date();
    var months = (now.getFullYear() - +parts[0]) * 12 + (now.getMonth() + 1 - +parts[1]);
    if (months >= 12) {
      var yrs = Math.floor(months / 12);
      exp.setAttribute('data-count', yrs);
      exp.setAttribute('data-suffix', yrs > 1 ? '+ yrs' : '+ yr');
    } else if (months >= 1) {
      exp.setAttribute('data-count', months);
      exp.setAttribute('data-suffix', '+ mo');
    }
    if (exp.hasAttribute('data-count')) {
      exp.textContent = exp.getAttribute('data-count') + exp.getAttribute('data-suffix');
    }
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = target + suffix; return; }
    var t0 = null, dur = 1400;
    var step = function (t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  var revealed = function (el) {
    el.classList.add('in-view');
    $$('[data-count]', el).forEach(countUp);
  };
  if (!hasIO || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { revealed(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form ---------- */
  var form = $('.contact-form');
  if (form) {
    var endpoint = (form.getAttribute('data-endpoint') || '').trim();
    var mailto = form.getAttribute('data-mailto');
    var status = $('.form-status', form);
    var btn = $('button[type="submit"]', form);
    var btnText = $('.btn-text', btn);
    var note = $('[data-form-note]', form);
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (endpoint && note) note.textContent = 'I usually reply within a couple of days.';

    var rules = {
      name: function (v) { return !v ? 'Please enter your name.' : v.length < 2 ? 'Name should be at least 2 characters.' : ''; },
      email: function (v) { return !v ? 'Please enter your email address.' : !EMAIL_RE.test(v) ? 'Please enter a valid email, e.g. name@example.com.' : ''; },
      subject: function (v) { return !v ? 'Please add a subject.' : ''; },
      message: function (v) { return !v ? 'Please write a message.' : v.length < 10 ? 'Message should be at least 10 characters.' : ''; }
    };

    var validate = function (input) {
      var msg = rules[input.name](input.value.trim());
      var field = input.closest('.field');
      field.classList.toggle('invalid', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      $('.field-error', field).textContent = msg;
      return !msg;
    };
    var inputs = $$('input, textarea', form).filter(function (i) { return rules[i.name]; });
    inputs.forEach(function (i) {
      i.addEventListener('blur', function () { if (i.value) validate(i); });
      i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') validate(i); });
    });

    var setStatus = function (msg, type) { status.textContent = msg; status.className = 'form-status' + (type ? ' ' + type : ''); };
    var val = function (name) { return form.elements[name].value.trim(); };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', '');
      var bad = null;
      inputs.forEach(function (i) { if (!validate(i) && !bad) bad = i; });
      if (bad) { bad.focus(); return; }
      if (form.elements._gotcha && form.elements._gotcha.value) return; // bot

      if (!endpoint) { // mailto fallback
        var body = val('message') + '\n\n— ' + val('name') + ' (' + val('email') + ')';
        window.location.href = 'mailto:' + mailto +
          '?subject=' + encodeURIComponent(val('subject')) +
          '&body=' + encodeURIComponent(body);
        setStatus('Your email app should open with the message ready to send.', 'success');
        return;
      }

      btn.disabled = true;
      btnText.textContent = 'Sending…';
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (res.ok) { form.reset(); setStatus('Thanks! Your message has been sent.', 'success'); return; }
          return res.json().then(function (d) {
            var err = new Error(d && d.errors ? d.errors.map(function (x) { return x.message; }).join(', ') : '');
            err.fromServer = true; throw err;
          });
        })
        .catch(function (err) {
          setStatus((err && err.fromServer && err.message) || 'Something went wrong. Please email me directly at ' + mailto + '.', 'error');
        })
        .then(function () { btn.disabled = false; btnText.textContent = 'Send message'; });
    });
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
