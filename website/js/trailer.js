(function () {
  'use strict';

  var KEY = 'mtc_trailer_seen';
  var trailer = document.getElementById('trailer');
  if (!trailer) return;

  if (localStorage.getItem(KEY)) {
    trailer.remove();
    return;
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.style.overflow = 'hidden';

  // --- Canvas: flowing grid + data particles ---
  var canvas = document.getElementById('trailerCanvas');
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Grid lines
  var gridSpacing = 60;
  var gridPhase = 0;

  // Data particles flowing along grid lines
  var particles = [];
  var maxParticles = reduceMotion ? 0 : 60;
  function spawnParticle() {
    var horizontal = Math.random() > 0.5;
    if (horizontal) {
      particles.push({
        x: -20,
        y: Math.floor(Math.random() * (H / gridSpacing)) * gridSpacing,
        vx: 1 + Math.random() * 2.5,
        vy: 0,
        life: 1,
        size: 1 + Math.random() * 1.5,
        hue: Math.random() > 0.3 ? 220 : 200
      });
    } else {
      particles.push({
        x: Math.floor(Math.random() * (W / gridSpacing)) * gridSpacing,
        y: -20,
        vx: 0,
        vy: 1 + Math.random() * 2.5,
        life: 1,
        size: 1 + Math.random() * 1.5,
        hue: Math.random() > 0.3 ? 220 : 200
      });
    }
  }

  // Pulse rings at intersections
  var pulses = [];
  function spawnPulse() {
    var gx = Math.floor(Math.random() * (W / gridSpacing)) * gridSpacing;
    var gy = Math.floor(Math.random() * (H / gridSpacing)) * gridSpacing;
    pulses.push({ x: gx, y: gy, r: 0, maxR: 30 + Math.random() * 40, opacity: 0.4 });
  }

  var animating = true;
  var frameCount = 0;

  function drawFrame() {
    if (!animating) return;
    ctx.clearRect(0, 0, W, H);

    // Animated grid
    gridPhase += 0.003;
    var gridAlpha = 0.04 + Math.sin(gridPhase) * 0.015;
    ctx.strokeStyle = 'rgba(37, 99, 235, ' + gridAlpha + ')';
    ctx.lineWidth = 0.5;
    for (var x = 0; x < W; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (var y = 0; y < H; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Intersection dots
    ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
    for (var ix = 0; ix < W; ix += gridSpacing) {
      for (var iy = 0; iy < H; iy += gridSpacing) {
        ctx.beginPath();
        ctx.arc(ix, iy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Spawn particles
    if (frameCount % 3 === 0 && particles.length < maxParticles) {
      spawnParticle();
    }
    if (frameCount % 60 === 0 && pulses.length < 5) {
      spawnPulse();
    }

    // Update & draw particles
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Trail
      var trailLen = 20;
      var grad = ctx.createLinearGradient(
        p.x - p.vx * trailLen, p.y - p.vy * trailLen,
        p.x, p.y
      );
      grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0.6)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = p.size;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * trailLen, p.y - p.vy * trailLen);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Glow dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size + 1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
      ctx.fill();

      if (p.x > W + 20 || p.y > H + 20) {
        particles.splice(i, 1);
      }
    }

    // Pulse rings
    for (var j = pulses.length - 1; j >= 0; j--) {
      var ring = pulses[j];
      ring.r += 0.5;
      ring.opacity *= 0.98;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(37, 99, 235, ' + ring.opacity + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
      if (ring.r > ring.maxR) pulses.splice(j, 1);
    }

    frameCount++;
    requestAnimationFrame(drawFrame);
  }

  if (!reduceMotion) {
    requestAnimationFrame(drawFrame);
  }

  // --- Sequenced text reveals ---
  var lines = trailer.querySelectorAll('.trailer-line');
  var schedule = [
    // [index, showTime, fadeTime]
    [0, 600, 3200],
    [1, 1400, 3200],
    [2, 2600, 4800],
    [3, 5200, null],
    [4, 5600, null],
    [5, 6400, null]
  ];

  var timers = [];

  function runSequence() {
    schedule.forEach(function (entry) {
      var idx = entry[0], showAt = entry[1], fadeAt = entry[2];
      timers.push(setTimeout(function () {
        lines[idx].classList.add('show');
      }, showAt));
      if (fadeAt) {
        timers.push(setTimeout(function () {
          lines[idx].classList.add('fade');
        }, fadeAt));
      }
    });

    // Auto-dismiss after full sequence
    timers.push(setTimeout(function () {
      dismiss();
    }, 9000));
  }

  function dismiss() {
    if (trailer.classList.contains('done')) return;
    timers.forEach(clearTimeout);
    animating = false;
    trailer.classList.add('done');
    document.body.style.overflow = '';
    localStorage.setItem(KEY, '1');
    setTimeout(function () {
      trailer.remove();
    }, 1400);
  }

  // Skip button
  var skipBtn = document.getElementById('trailerSkip');
  if (skipBtn) {
    skipBtn.addEventListener('click', dismiss);
  }

  // ESC key to skip
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') dismiss();
  });

  runSequence();
})();
