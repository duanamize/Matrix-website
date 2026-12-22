/* ===================================================================
   Matrix Techno Consulting — site interactions (shared by all pages)
   =================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Preloader (home only) ---------- */
  var pre = $('#preloader');
  if (pre) {
    var hidePre = function () { pre.classList.add('hidden'); };
    window.addEventListener('load', function () { setTimeout(hidePre, 400); });
    setTimeout(hidePre, 3000);
  }

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Navbar, scroll progress, back-to-top ---------- */
  var navbar = $('#navbar');
  var backToTop = $('#backToTop');
  var progressBar = $('#scrollProgress');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (navbar) navbar.classList.toggle('scrolled', y > 40);
    if (backToTop) backToTop.classList.toggle('show', y > 600);
    if (progressBar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTop) backToTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* ---------- Mobile nav ---------- */
  var navToggle = $('#navToggle');
  var navLinks = $('#navLinks');
  var navBackdrop = $('#navBackdrop');
  function setNav(open) {
    if (!navToggle || !navLinks) return;
    navToggle.classList.toggle('open', open);
    navLinks.classList.toggle('open', open);
    if (navBackdrop) navBackdrop.classList.toggle('show', open);
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (navToggle) {
    navToggle.addEventListener('click', function () { setNav(!navLinks.classList.contains('open')); });
    $$('a', navLinks).forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    if (navBackdrop) navBackdrop.addEventListener('click', function () { setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setNav(false); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$('.reveal');
  if (hasIO && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- Counters ---------- */
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    if (reduceMotion) { el.textContent = target.toLocaleString('en-IN'); return; }
    var duration = 1700, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$('.counter');
  if (hasIO) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Typed rotating words ---------- */
  var typed = $('[data-typed]');
  if (typed) {
    var words = typed.getAttribute('data-typed').split('|');
    if (reduceMotion) {
      typed.textContent = words[0];
    } else {
      var wi = 0, ci = 0, deleting = false;
      (function typeLoop() {
        var w = words[wi];
        ci += deleting ? -1 : 1;
        typed.textContent = w.slice(0, ci);
        var delay = deleting ? 45 : 85;
        if (!deleting && ci === w.length) { deleting = true; delay = 1800; }
        else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
        setTimeout(typeLoop, delay);
      })();
    }
  }

  /* ---------- Spotlight + tilt on cards ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    $$('.card.spot').forEach(function (card) {
      var tilt = card.classList.contains('tilt') && !reduceMotion;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
        if (tilt) {
          var rx = ((y / r.height) - 0.5) * -6, ry = ((x / r.width) - 0.5) * 6;
          card.style.transform = 'translateY(-6px) perspective(800px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
        }
      });
      card.addEventListener('mouseleave', function () { if (tilt) card.style.transform = ''; });
    });

    var glow = $('#cursorGlow');
    if (glow && !reduceMotion) {
      document.addEventListener('mousemove', function (e) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
        glow.classList.add('active');
      });
      document.addEventListener('mouseleave', function () { glow.classList.remove('active'); });
    }
  }

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var btns = $$('.tab-btn', wrap), panels = $$('.tab-panel', wrap), bar = $('.tabs-progress', wrap);
    function activate(i) {
      btns.forEach(function (b, j) { b.classList.toggle('active', j === i); b.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
      panels.forEach(function (p, j) { p.classList.toggle('active', j === i); });
      if (bar) bar.style.width = ((i + 1) / btns.length * 100) + '%';
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { activate(i); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
          btns[n].focus(); activate(n);
        }
      });
    });
  });

  /* ---------- Accordion ---------- */
  $$('.acc-head').forEach(function (head) {
    head.addEventListener('click', function () {
      var item = head.closest('.acc-item');
      var group = item.parentElement;
      var willOpen = !item.classList.contains('open');
      if (group && group.hasAttribute('data-single')) {
        $$('.acc-item', group).forEach(function (it) {
          it.classList.remove('open');
          var h = $('.acc-head', it); if (h) h.setAttribute('aria-expanded', 'false');
        });
      }
      item.classList.toggle('open', willOpen);
      head.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  /* ---------- Project filter ---------- */
  var filterBar = $('[data-filter-bar]');
  if (filterBar) {
    var cards = $$('[data-cat]');
    $$('.filter-btn', filterBar).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        $$('.filter-btn', filterBar).forEach(function (b) { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        cards.forEach(function (c) {
          var show = f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) !== -1;
          c.classList.toggle('hide', !show);
          c.classList.remove('pop');
          if (show) { void c.offsetWidth; c.classList.add('pop', 'in-view'); }
        });
      });
    });
  }

  /* ---------- Contact form ----------
     If the form has data-endpoint (e.g. a Formspree URL), it POSTs there.
     Otherwise it falls back to opening the visitor's email client. */
  var form = $('#contactForm');
  if (form) {
    var submitBtn = $('#formSubmit', form);
    var note = $('#formNote', form);
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(name, msg) {
      var input = form.elements[name];
      if (!input) return;
      var group = input.closest('.form-group');
      var err = group && $('.field-error', group);
      if (group) group.classList.toggle('invalid', !!msg);
      if (err) err.textContent = msg || '';
    }
    function setNote(msg, kind) {
      note.textContent = msg;
      note.className = 'form-note' + (kind ? ' ' + kind : '');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return (form.elements[n] && form.elements[n].value || '').trim(); };
      if (v('website')) return; // honeypot

      var ok = true;
      setError('name', ''); setError('email', ''); setError('message', '');
      if (v('name').length < 2) { setError('name', 'Please enter your name.'); ok = false; }
      if (!emailRe.test(v('email'))) { setError('email', 'Please enter a valid email address.'); ok = false; }
      if (v('message').length < 10) { setError('message', 'Please share a few details about your project.'); ok = false; }
      var consent = form.elements['consent'];
      if (consent && !consent.checked) { setNote('Please accept the privacy notice to continue.', 'err'); ok = false; }
      if (!ok) { if (!consent || consent.checked) setNote('Please correct the highlighted fields.', 'err'); return; }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      setNote('', '');

      var endpoint = form.getAttribute('data-endpoint');
      var finish = function (msg, kind, reset) {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        setNote(msg, kind);
        if (reset) form.reset();
      };

      if (endpoint) {
        fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(function (res) {
            if (res.ok) finish('Thank you — your enquiry has been sent. We will respond shortly.', 'ok', true);
            else finish('Sorry, something went wrong. Please email or call us directly.', 'err', false);
          })
          .catch(function () { finish('Network error. Please email or call us directly.', 'err', false); });
        return;
      }

      var to = form.getAttribute('data-mailto') || 'harshlal9@outlook.com';
      var body = 'Name: ' + v('name') + '\nEmail: ' + v('email') + '\nPhone: ' + v('phone') +
        '\nCompany: ' + v('company') + '\nArea of interest: ' + v('service') + '\n\nProject details:\n' + v('message');
      var href = 'mailto:' + to + '?subject=' + encodeURIComponent('Website enquiry: ' + v('service')) + '&body=' + encodeURIComponent(body);
      setTimeout(function () {
        window.location.href = href;
        finish('Your email app should now open with the enquiry pre-filled. Just press send.', 'ok', true);
      }, 600);
    });
  }

  /* ---------- Network canvas (hero backgrounds) ---------- */
  $$('.net-canvas').forEach(function (canvas) {
    if (!canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, nodes = [], running = false, visible = true, raf = null;
    var pointer = { x: -9999, y: -9999 };

    function resize() {
      W = canvas.width = Math.max(1, canvas.offsetWidth * dpr);
      H = canvas.height = Math.max(1, canvas.offsetHeight * dpr);
      var count = Math.min(80, Math.max(24, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 15000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3 * dpr, vy: (Math.random() - 0.5) * 0.3 * dpr,
          r: (Math.random() * 1.4 + 0.8) * dpr, hot: Math.random() < 0.12
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var maxD = 140 * dpr, maxD2 = maxD * maxD;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!reduceMotion) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
          var pdx = n.x - pointer.x, pdy = n.y - pointer.y, pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < 14400 * dpr * dpr) { n.x += pdx * 0.008; n.y += pdy * 0.008; }
        }
        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j], dx = n.x - m.x, dy = n.y - m.y, d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            ctx.strokeStyle = 'rgba(0,217,255,' + ((1 - Math.sqrt(d2) / maxD) * 0.45).toFixed(3) + ')';
            ctx.lineWidth = dpr * 0.8;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
      }
      for (var k = 0; k < nodes.length; k++) {
        var p = nodes[k];
        ctx.beginPath();
        ctx.fillStyle = p.hot ? 'rgba(245,158,11,0.9)' : 'rgba(96,200,255,0.85)';
        ctx.arc(p.x, p.y, p.hot ? p.r * 1.5 : p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    }
    function start() { if (running || reduceMotion) return; running = true; loop(); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    resize();
    draw();
    start();

    if (hasIO) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !document.hidden) start(); else stop();
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (visible) start(); });

    var host = canvas.parentElement;
    host.addEventListener('mousemove', function (e) {
      var r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) * dpr; pointer.y = (e.clientY - r.top) * dpr;
    });
    host.addEventListener('mouseleave', function () { pointer.x = pointer.y = -9999; });

    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { resize(); draw(); }, 200); });
  });
})();
