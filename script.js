/* =========================================================
   Ram Kumar · Portfolio — Main Script v3
   Three.js node globe · Lenis · GSAP · magnetic · tilt
   ========================================================= */

(function () {
  'use strict';

  /* ── WAIT FOR GSAP + THREE.JS ──────────────────────────── */
  function waitForLibs(cb) {
    var tries = 0;
    var interval = setInterval(function () {
      tries++;
      if (
        typeof gsap !== 'undefined' &&
        typeof THREE !== 'undefined' &&
        typeof Lenis !== 'undefined' &&
        typeof VanillaTilt !== 'undefined'
      ) {
        clearInterval(interval);
        cb();
      }
      if (tries > 80) { clearInterval(interval); cb(); }
    }, 50);
  }

  /* ── LOADER ─────────────────────────────────────────────── */
  function initLoader(onDone) {
    var loader = document.getElementById('loader');
    if (!loader) { onDone(); return; }
    setTimeout(function () {
      loader.classList.add('done');
      document.body.classList.remove('loading');
      onDone();
    }, 2000);
  }

  /* ── LENIS SMOOTH SCROLL ────────────────────────────────── */
  var lenis;
  function initLenis() {
    lenis = new Lenis({
      duration: 1.3,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4
    });
    function raf(time) {
      lenis.raf(time);
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.update();
      }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
      ScrollTrigger.refresh();
    }
  }

  /* ── THREE.JS HERO CANVAS ───────────────────────────────── */
  function initHeroCanvas() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0);

    /* Node geometry — sphere of dots */
    var group = new THREE.Group();
    scene.add(group);

    var nodeCount = 140;
    var radius = 2.8;
    var positions = [];

    /* Create dots on sphere surface using fibonacci lattice */
    var geometry = new THREE.BufferGeometry();
    var pos = new Float32Array(nodeCount * 3);
    var golden = Math.PI * (3 - Math.sqrt(5));

    for (var i = 0; i < nodeCount; i++) {
      var y = 1 - (i / (nodeCount - 1)) * 2;
      var r = Math.sqrt(1 - y * y);
      var theta = golden * i;
      var x = Math.cos(theta) * r * radius;
      var z = Math.sin(theta) * r * radius;
      var yy = y * radius;
      pos[i * 3]     = x;
      pos[i * 3 + 1] = yy;
      pos[i * 3 + 2] = z;
      positions.push(new THREE.Vector3(x, yy, z));
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var dotMat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true
    });
    var dots = new THREE.Points(geometry, dotMat);
    group.add(dots);

    /* Connection lines — connect nearby nodes */
    var linePositions = [];
    var connectDist = 1.5;
    for (var a = 0; a < positions.length; a++) {
      for (var b = a + 1; b < positions.length; b++) {
        if (positions[a].distanceTo(positions[b]) < connectDist) {
          linePositions.push(positions[a].x, positions[a].y, positions[a].z);
          linePositions.push(positions[b].x, positions[b].y, positions[b].z);
        }
      }
    }
    var lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    var lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.12
    });
    var lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    /* Second ring — cyan accent */
    var geo2 = new THREE.BufferGeometry();
    var pos2 = new Float32Array(60 * 3);
    var positions2 = [];
    for (var j = 0; j < 60; j++) {
      var y2 = 1 - (j / 59) * 2;
      var r2 = Math.sqrt(1 - y2 * y2);
      var theta2 = golden * j * 1.4;
      var x2 = Math.cos(theta2) * r2 * (radius + 0.5);
      var z2 = Math.sin(theta2) * r2 * (radius + 0.5);
      var yy2 = y2 * (radius + 0.5);
      pos2[j * 3]     = x2;
      pos2[j * 3 + 1] = yy2;
      pos2[j * 3 + 2] = z2;
      positions2.push(new THREE.Vector3(x2, yy2, z2));
    }
    geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3));
    var dotMat2 = new THREE.PointsMaterial({
      color: 0x06b6d4,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true
    });
    var dots2 = new THREE.Points(geo2, dotMat2);
    group.add(dots2);

    /* Mouse interaction */
    var mouse = { x: 0, y: 0 };
    var target = { x: 0, y: 0 };

    document.addEventListener('mousemove', function (e) {
      mouse.x = (e.clientX / window.innerWidth  - 0.5) * 1.2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 1.2;
    });

    /* Animate */
    var rotY = 0, rotX = 0;
    var clock = new THREE.Clock();

    function animateCanvas() {
      requestAnimationFrame(animateCanvas);
      var delta = clock.getDelta();

      rotY += 0.0012;
      target.x += (mouse.x * 0.6 - target.x) * 0.04;
      target.y += (-mouse.y * 0.6 - target.y) * 0.04;

      group.rotation.y = rotY + target.x;
      group.rotation.x = target.y;

      /* Pulsing dots */
      dotMat.opacity = 0.6 + Math.sin(clock.elapsedTime * 1.2) * 0.25;
      lineMat.opacity = 0.08 + Math.sin(clock.elapsedTime * 0.8) * 0.05;

      renderer.render(scene, camera);
    }
    animateCanvas();

    /* Resize */
    window.addEventListener('resize', function () {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  }

  /* ── CUSTOM CURSOR ──────────────────────────────────────── */
  function initCursor() {
    var dot   = document.getElementById('cursor-dot');
    var ring  = document.getElementById('cursor-ring');
    var trail = document.getElementById('cursor-trail');
    if (!dot) return;

    var cx = -100, cy = -100;
    var rx = -100, ry = -100;
    var tx = -100, ty = -100;

    document.addEventListener('mousemove', function (e) {
      cx = e.clientX; cy = e.clientY;
    });

    function animateCursor() {
      requestAnimationFrame(animateCursor);
      dot.style.left   = cx + 'px';
      dot.style.top    = cy + 'px';
      rx += (cx - rx) * 0.18;
      ry += (cy - ry) * 0.18;
      ring.style.left  = rx + 'px';
      ring.style.top   = ry + 'px';
      tx += (cx - tx) * 0.09;
      ty += (cy - ty) * 0.09;
      trail.style.left = tx + 'px';
      trail.style.top  = ty + 'px';
    }
    animateCursor();

    /* Hover effects */
    var hoverEls = document.querySelectorAll('a, button, .tilt-card, .tech-badge, .chip, .tag, input, textarea');
    hoverEls.forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
    });
  }

  /* ── MAGNETIC BUTTONS ───────────────────────────────────── */
  function initMagnetics() {
    var magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(function (el) {
      var strength = 0.35;
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var cx = rect.left + rect.width  / 2;
        var cy = rect.top  + rect.height / 2;
        var dx = (e.clientX - cx) * strength;
        var dy = (e.clientY - cy) * strength;
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ── NAV SCROLL BEHAVIOR ────────────────────────────────── */
  function initNav() {
    var nav = document.getElementById('nav');
    var hamburger = document.getElementById('nav-hamburger');
    var mobileMenu = document.getElementById('mobile-menu');
    var mobileLinks = document.querySelectorAll('.mobile-link');
    var backTop = document.getElementById('back-to-top');
    var navLinks = document.querySelectorAll('.nav-link');

    /* Scroll state */
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      if (window.scrollY > 400) {
        backTop.classList.add('visible');
      } else {
        backTop.classList.remove('visible');
      }
    }, { passive: true });

    /* Hamburger */
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        var isOpen = hamburger.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen.toString());
        if (isOpen) {
          mobileMenu.classList.add('open');
          document.body.classList.add('menu-open');
        } else {
          mobileMenu.classList.remove('open');
          document.body.classList.remove('menu-open');
        }
      });

      /* Close on link click */
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          mobileMenu.classList.remove('open');
          document.body.classList.remove('menu-open');
        });
      });

      /* Close on backdrop click */
      mobileMenu.addEventListener('click', function (e) {
        if (e.target === mobileMenu) {
          hamburger.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          mobileMenu.classList.remove('open');
          document.body.classList.remove('menu-open');
        }
      });
    }

    /* Active nav highlight */
    var sections = document.querySelectorAll('section[id]');
    function highlightNav() {
      var scrollY = window.scrollY + 100;
      sections.forEach(function (section) {
        var sTop = section.offsetTop;
        var sH   = section.offsetHeight;
        var id   = section.getAttribute('id');
        var link = document.querySelector('.nav-link[href="#' + id + '"]');
        if (link) {
          if (scrollY >= sTop && scrollY < sTop + sH) {
            navLinks.forEach(function (nl) { nl.classList.remove('active'); });
            link.classList.add('active');
          }
        }
      });
    }
    window.addEventListener('scroll', highlightNav, { passive: true });

    /* Smooth scroll for all anchors */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: -70, duration: 1.4 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    /* Back to top */
    if (backTop) {
      backTop.addEventListener('click', function () {
        if (lenis) { lenis.scrollTo(0, { duration: 1.4 }); }
        else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      });
    }
  }

  /* ── SCROLL REVEAL ──────────────────────────────────────── */
  function initReveal() {
    var revealEls = document.querySelectorAll('.reveal-up, .reveal-side');
    if (!revealEls.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ── SKILL BARS ─────────────────────────────────────────── */
  function initSkillBars() {
    var fills = document.querySelectorAll('.skill-fill');
    if (!fills.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var pct = el.getAttribute('data-pct') || '0';
          el.style.width = pct + '%';
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    fills.forEach(function (fill) { observer.observe(fill); });
  }

  /* ── COUNTERS ───────────────────────────────────────────── */
  function initCounters() {
    var counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-target'), 10);
          var start = 0;
          var duration = 1600;
          var startTime = null;
          function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(ease * target);
            if (progress < 1) { requestAnimationFrame(step); }
            else { el.textContent = target; }
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  /* ── TIMELINE PROGRESS ──────────────────────────────────── */
  function initTimeline() {
    var progress = document.getElementById('timeline-progress');
    var wrap     = document.getElementById('timeline-wrap');
    if (!progress || !wrap) return;

    window.addEventListener('scroll', function () {
      var rect = wrap.getBoundingClientRect();
      var total = wrap.offsetHeight;
      var visible = Math.max(0, Math.min(total, window.innerHeight - rect.top));
      var pct = Math.min(100, (visible / total) * 100);
      progress.style.height = pct + '%';
    }, { passive: true });
  }

  /* ── VANILLA TILT ───────────────────────────────────────── */
  function initTilt() {
    if (typeof VanillaTilt === 'undefined') return;
    var tiltEls = document.querySelectorAll('.tilt-card');
    VanillaTilt.init(tiltEls, {
      max: 8,
      speed: 600,
      glare: true,
      'max-glare': 0.1,
      scale: 1.02,
      perspective: 900
    });
  }

  /* ── PROJECT CARD GLOW FOLLOW ───────────────────────────── */
  function initCardGlow() {
    var cards = document.querySelectorAll('.project-card, .service-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var glow = card.querySelector('.card-glow');
        if (!glow) return;
        var rect = card.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
        var y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
        glow.style.background = 'radial-gradient(circle at ' + x + '% ' + y + '%, rgba(99,102,241,0.18), transparent 55%)';
        glow.style.opacity = '1';
      });
      card.addEventListener('mouseleave', function () {
        var glow = card.querySelector('.card-glow');
        if (glow) glow.style.opacity = '0';
      });
    });
  }

  /* ── CONTACT FORM ───────────────────────────────────────── */
  function initForm() {
    var form    = document.getElementById('contact-form');
    var success = document.getElementById('form-success');
    var btn     = document.getElementById('form-submit-btn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name    = form.querySelector('#name').value.trim();
      var email   = form.querySelector('#email').value.trim();
      var message = form.querySelector('#message').value.trim();
      if (!name || !email || !message) return;

      /* Simulate send */
      var btnText = btn.querySelector('.btn-text');
      btnText.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(function () {
        btnText.textContent = 'Send Message';
        btn.disabled = false;
        form.reset();
        if (success) { success.removeAttribute('hidden'); }
        setTimeout(function () { if (success) success.setAttribute('hidden', ''); }, 5000);
      }, 1200);
    });
  }

  /* ── CURSOR SPOTLIGHT ───────────────────────────────────── */
  function initSpotlight() {
    var hero = document.querySelector('.hero-section');
    if (!hero) return;
    var spotlight = document.createElement('div');
    spotlight.style.cssText = [
      'position:absolute',
      'pointer-events:none',
      'width:600px',
      'height:600px',
      'border-radius:50%',
      'background:radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 60%)',
      'transform:translate(-50%,-50%)',
      'z-index:4',
      'transition:opacity 0.3s ease',
      'opacity:0'
    ].join(';');
    hero.appendChild(spotlight);

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      spotlight.style.left = (e.clientX - rect.left) + 'px';
      spotlight.style.top  = (e.clientY - rect.top)  + 'px';
      spotlight.style.opacity = '1';
    });
    hero.addEventListener('mouseleave', function () {
      spotlight.style.opacity = '0';
    });
  }

  /* ── GSAP SCROLL ANIMATIONS ─────────────────────────────── */
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    /* Hero headline split-word stagger */
    var words = document.querySelectorAll('.hero-word');
    gsap.fromTo(words, {
      y: 80, opacity: 0
    }, {
      y: 0, opacity: 1,
      duration: 1,
      stagger: 0.14,
      ease: 'power4.out',
      delay: 2.1 /* after loader */
    });

    /* Hero sub reveal */
    gsap.fromTo('.hero-sub', { y: 32, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 2.45
    });
    gsap.fromTo('.hero-ctas', { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 2.6
    });
    gsap.fromTo('.hero-stats', { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 2.75
    });
    gsap.fromTo('.hero-badge', { y: -16, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 1.95
    });

    /* Code floats */
    gsap.fromTo('.code-float', { opacity: 0, y: 20 }, {
      opacity: 0.7, y: 0, duration: 1, stagger: 0.3, ease: 'power2.out', delay: 2.8
    });

    /* Section headings - parallax */
    gsap.utils.toArray('.section-heading').forEach(function (el) {
      gsap.fromTo(el, { y: 50 }, {
        y: -20,
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    });

    /* About photo parallax */
    var photoFrame = document.getElementById('photo-frame');
    if (photoFrame) {
      gsap.fromTo(photoFrame, { y: 40, scale: 0.96, opacity: 0 }, {
        y: 0, scale: 1, opacity: 1,
        duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: photoFrame, start: 'top 85%' }
      });
    }

    /* Project cards stagger */
    gsap.utils.toArray('.project-card').forEach(function (card, i) {
      gsap.fromTo(card, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%'
        },
        delay: i * 0.05
      });
    });

    /* Tech badges wave */
    gsap.utils.toArray('.tech-badge').forEach(function (badge, i) {
      gsap.fromTo(badge, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: badge,
          start: 'top 90%'
        },
        delay: i * 0.04
      });
    });

    /* Timeline items */
    gsap.utils.toArray('.timeline-item').forEach(function (item) {
      gsap.fromTo(item, { x: -40, opacity: 0 }, {
        x: 0, opacity: 1,
        duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%' }
      });
    });

    /* Service cards */
    gsap.utils.toArray('.service-card').forEach(function (card, i) {
      gsap.fromTo(card, { y: 50, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
        delay: i * 0.08
      });
    });

    /* Focus cards */
    gsap.utils.toArray('.focus-card').forEach(function (card, i) {
      gsap.fromTo(card, { y: 40, opacity: 0, scale: 0.96 }, {
        y: 0, opacity: 1, scale: 1,
        duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
        delay: i * 0.07
      });
    });

    /* Scroll-based nav opacity */
    gsap.to('#nav', {
      borderBottomColor: 'rgba(255,255,255,0.08)',
      scrollTrigger: {
        trigger: 'body',
        start: 'top+=60',
        scrub: true
      }
    });
  }

  /* ── HERO PARALLAX ──────────────────────────────────────── */
  function initHeroParallax() {
    var heroContent = document.querySelector('.hero-content');
    var auroraDivs  = document.querySelectorAll('.aurora');
    if (!heroContent) return;

    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      var pct = scrollY / window.innerHeight;
      heroContent.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
      heroContent.style.opacity = Math.max(0, 1 - pct * 1.5).toString();
      auroraDivs.forEach(function (a, i) {
        a.style.transform = 'translateY(' + (scrollY * (0.15 + i * 0.05)) + 'px)';
      });
    }, { passive: true });
  }

  /* ── INIT ALL ───────────────────────────────────────────── */
  function boot() {
    initLoader(function () {
      initGSAP();
      initHeroParallax();
    });
    initHeroCanvas();
    initCursor();
    initMagnetics();
    initNav();
    initReveal();
    initSkillBars();
    initCounters();
    initTimeline();
    initTilt();
    initCardGlow();
    initForm();
    initSpotlight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      waitForLibs(boot);
    });
  } else {
    waitForLibs(boot);
  }

})();
