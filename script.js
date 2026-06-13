/* ================================================================
   ULTRA PREMIUM PORTFOLIO — script.js
   GSAP · ScrollTrigger · Particles · Custom Animations
   ================================================================ */

'use strict';

// Register GSAP Plugins
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ================================================================
   1. LOADING SCREEN
   ================================================================ */
(function initLoader() {
  const loader   = document.getElementById('loader');
  const loaderBar  = document.getElementById('loaderBar');
  const loaderText = document.getElementById('loaderText');

  if (!loader || !loaderBar || !loaderText) {
    initApp();
    return;
  }

  const steps = [
    { pct: 25, text: 'Loading assets...' },
    { pct: 55, text: 'Compiling components...' },
    { pct: 85, text: 'Initializing animations...' },
    { pct: 100, text: 'Ready!' }
  ];

  let i = 0;
  const step = () => {
    if (i >= steps.length) return;
    const s = steps[i++];
    loaderBar.style.width = s.pct + '%';
    loaderText.textContent = s.text;
    setTimeout(i < steps.length ? step : finishLoader, i < steps.length ? 250 : 450);
  };

  const finishLoader = () => {
    loader.classList.add('hidden');
    loader.addEventListener('transitionend', () => {
      loader.remove();
    }, { once: true });
    initApp();
  };

  setTimeout(step, 100);
})();

/* ================================================================
   2. APP INITIALIZATION
   ================================================================ */
function initApp() {
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initCursorSpotlight();
  initParticles();
  initHeroAnimations();
  initEcosystemNodes();
  initPhilosophySpotlights();
  initProjectParallax();
  initScrollReveal();
  initBackToTop();
  initSmoothScroll();
  initFormHandler();
  initFooterYear();
  initPhotoTilt();
}

/* ================================================================
   3. SCROLL PROGRESS
   ================================================================ */
function initScrollProgress() {
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.body.style.setProperty('--scroll-progress', pct.toFixed(2) + '%');
  };
  window.addEventListener('scroll', update, { passive: true });
}

/* ================================================================
   4. NAVBAR
   ================================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) {
        current = s.id;
      }
    });

    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ================================================================
   5. MOBILE MENU
   ================================================================ */
function initMobileMenu() {
  const btn  = document.getElementById('navHamburger');
  const menu = document.getElementById('mobileMenu');

  if (!btn || !menu) return;

  const toggle = () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    menu.setAttribute('aria-hidden', !isOpen);
  };

  btn.addEventListener('click', toggle);

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      menu.setAttribute('aria-hidden', true);
    });
  });

  // Reset menu state when resizing window to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      menu.setAttribute('aria-hidden', true);
    }
  });
}

/* ================================================================
   6. CURSOR SPOTLIGHT
   ================================================================ */
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  const dot       = document.getElementById('cursor-dot');

  if (!spotlight || !dot) return;

  if (window.matchMedia('(pointer: coarse)').matches) {
    spotlight.style.display = 'none';
    dot.style.display = 'none';
    return;
  }

  let mx = 0, my = 0;
  let sx = 0, sy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    document.documentElement.style.setProperty('--mouse-x', mx + 'px');
    document.documentElement.style.setProperty('--mouse-y', my + 'px');
  });

  const tick = () => {
    sx += (mx - sx) * 0.08;
    sy += (my - sy) * 0.08;
    spotlight.style.left = sx + 'px';
    spotlight.style.top  = sy + 'px';
    requestAnimationFrame(tick);
  };
  tick();

  const targets = document.querySelectorAll('a, button, [tabindex="0"]');
  targets.forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('hovering'));
    el.addEventListener('mouseleave', () => dot.classList.remove('hovering'));
  });
}

/* ================================================================
   7. PARTICLES.JS CONFIG
   ================================================================ */
function initParticles() {
  if (typeof particlesJS === 'undefined') return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 65, density: { enable: true, value_area: 800 } },
      color: { value: ['#2563eb', '#06b6d4', '#8b5cf6'] },
      shape: { type: 'circle' },
      opacity: { value: 0.18, random: true, anim: { enable: true, speed: 0.8, opacity_min: 0.02 } },
      size: { value: 2.5, random: true, anim: { enable: true, speed: 2, size_min: 0.5 } },
      line_linked: { enable: true, distance: 140, color: '#2563eb', opacity: 0.08, width: 1 },
      move: { enable: true, speed: 0.8, direction: 'none', random: true, straight: false, bounce: false }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick: { enable: true, mode: 'push' }
      },
      modes: {
        repulse: { distance: 80, duration: 0.4 },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
}

/* ================================================================
   8. HERO ANIMATIONS (GSAP)
   ================================================================ */
function initHeroAnimations() {
  if (typeof gsap === 'undefined') return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('#heroHeadline', { opacity: 0, y: 40, duration: 0.8, delay: 0.2 })
    .from('#heroSub',      { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
    .from('#btnExploreProducts', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
    .from('#heroVisual',   { opacity: 0, scale: 0.95, duration: 1 }, '-=0.5');

  // Mouse parallax on background containers (opposite directions for 3D depth)
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 35;
    const y = (e.clientY / window.innerHeight - 0.5) * 35;

    gsap.to('.global-mesh', { x: x, y: y, duration: 2.2, ease: 'power1.out' });
    gsap.to('.global-grid', { x: -x * 0.5, y: -y * 0.5, duration: 2.7, ease: 'power1.out' });
  });

  // Scroll parallax for grid and mesh background across the entire index page
  gsap.to('.global-grid', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true
    }
  });

  gsap.to('.global-mesh', {
    yPercent: -5,
    ease: 'none',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true
    }
  });
}

/* ================================================================
   9. ECOSYSTEM NODES CLICK LINKS
   ================================================================ */
function initEcosystemNodes() {
  const nodes = document.querySelectorAll('.eco-node[data-project]');
  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const id = parseInt(node.getAttribute('data-project'), 10);
      if (id) {
        openCaseStudy(id);
      }
    });
  });
}

/* ================================================================
   10. PHILOSOPHY CARDS SPOTLIGHT HOVERS
   ================================================================ */
function initPhilosophySpotlights() {
  const cards = document.querySelectorAll('.philosophy-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ================================================================
   11. GSAP SCROLL-TRIGGERED PROJECT PARALLAX
   ================================================================ */
function initProjectParallax() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const blocks = gsap.utils.toArray('.project-block');
  blocks.forEach(block => {
    const img = block.querySelector('.project-bg-img');
    if (!img) return;

    gsap.fromTo(img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: block,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });
}

/* ================================================================
   12. SCROLL REVEAL (IntersectionObserver)
   ================================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ================================================================
   13. BACK TO TOP
   ================================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================================
   14. SMOOTH SCROLL
   ================================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();

      const navH = document.getElementById('navbar')?.offsetHeight || 72;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ================================================================
   15. CONTACT FORM HANDLER
   ================================================================ */
function initFormHandler() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.querySelector('#contact-name').value.trim();
    const email   = form.querySelector('#contact-email').value.trim();
    const subject = form.querySelector('#contact-subject').value.trim();
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !subject || !message) {
      shakeElement(btn);
      return;
    }

    if (!isValidEmail(email)) {
      shakeElement(form.querySelector('#contact-email'));
      return;
    }

    // Simulate send
    btn.disabled = true;
    btn.querySelector('.submit-text').textContent = 'Sending...';
    btn.style.opacity = '0.8';

    await sleep(1500);

    btn.disabled = false;
    btn.querySelector('.submit-text').textContent = 'Send Message';
    btn.style.opacity = '1';

    success.hidden = false;
    form.reset();

    setTimeout(() => { success.hidden = true; }, 5000);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeElement(el) {
  if (typeof gsap !== 'undefined') {
    gsap.fromTo(el,
      { x: -8 },
      { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' }
    );
  }
  el.style.borderColor = '#ef4444';
  setTimeout(() => { el.style.borderColor = ''; }, 2000);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ================================================================
   16. CASE STUDY MODAL CONFIGURATION
   ================================================================ */
const caseStudies = {
  1: {
    title: 'Clinic Management SaaS Dashboard',
    url: '#contact',
    category: 'Healthcare SaaS · Dashboard',
    challenge: 'Managing patient EHR records, prescriptions, and appointment calendars efficiently across multi-role clinic operations (Doctors, Receptionists, Admins).',
    solution: 'Built a secure, centralized dashboard using Laravel backend APIs and Vue.js. Implemented dedicated modules for Prescription Management, Medicine Packages, and Appointment booking.',
    results: [
      'Centralized prescription generation and medicine package bundling',
      'Interactive real-time calendar slot booking system',
      'Optimized database queries for faster patient record search',
      'Role-based access controls for data security and administrative workflows'
    ],
    tech: ['Laravel', 'Vue.js', 'PHP', 'JavaScript', 'MySQL', 'REST API']
  },
  2: {
    title: 'ZHA Fashion Studio',
    url: 'https://zha-fashion-studio.vercel.app/',
    category: 'Creative Studio · Brand Lookbook',
    challenge: 'Showcasing designer fashion collections, brand narrative, and service offerings through a premium, responsive digital experience.',
    solution: 'Designed and developed a custom lookbook grid, interactive gallery sliders, and collection cards utilizing Vue.js and a Laravel backend.',
    results: [
      'Interactive visual preview effects for collection galleries',
      'Fully responsive brand identity layout optimized for all screen sizes',
      'Fast image loading speeds with background asset prefetching',
      'Clean contact forms and service display sections'
    ],
    tech: ['Laravel', 'Vue.js', 'JavaScript', 'MySQL']
  },
  3: {
    title: 'Beauty Parlour Management System',
    url: 'https://bridal-management.vercel.app/login',
    category: 'Business Management · SaaS',
    challenge: 'Replacing manual booking systems and loose billing workflows with a single structured digital management solution for parlour operations.',
    solution: 'Developed an appointment booking grid, digital receipt/billing tracking, and a customer profile management CRM with Laravel and Vue.js.',
    results: [
      'Structured slot booking grid preventing double bookings',
      'Customer profile management tracking treatment histories',
      'Digital billing module for instant receipt and invoice tracking',
      'Comprehensive administrative controls for business owners'
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'REST API']
  },
  4: {
    title: 'E-Commerce Platform',
    url: 'https://ecommerce-roan-six-86.vercel.app/',
    category: 'Digital Retail · Storefront',
    challenge: 'Designing a secure storefront with stateful cart management, secure user checkouts, and clean order processing records.',
    solution: 'Developed a robust product catalog, responsive shopping cart drawer, user authentication gates, and structured order records with Laravel and Vue.js.',
    results: [
      'Interactive product filters and responsive grid displays',
      'Dynamic shopping cart state management',
      'Secure customer login and authorization handling',
      'Structured order tracking and billing summaries for checkouts'
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'JavaScript']
  }
};

function openCaseStudy(id) {
  const data  = caseStudies[id];
  const modal = document.getElementById('caseStudyModal');
  const body  = document.getElementById('modalBody');

  if (!data || !modal || !body) return;

  body.innerHTML = `
    <div style="margin-bottom:1.5rem">
      <span style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--primary)">${data.category}</span>
      <h2 id="modalTitle" style="font-family:var(--font-display);font-size:1.75rem;font-weight:800;color:var(--text);margin-top:.5rem;letter-spacing:-.02em">${data.title}</h2>
    </div>

    <div style="margin-bottom:1.5rem">
      <h3 style="font-size:.875rem;font-weight:700;color:var(--text);margin-bottom:.5rem">Challenge</h3>
      <p style="font-size:.9rem;color:var(--text-3);line-height:1.7">${data.challenge}</p>
    </div>

    <div style="margin-bottom:1.5rem">
      <h3 style="font-size:.875rem;font-weight:700;color:var(--text);margin-bottom:.5rem">Solution</h3>
      <p style="font-size:.9rem;color:var(--text-3);line-height:1.7">${data.solution}</p>
    </div>

    <div style="margin-bottom:2rem">
      <h3 style="font-size:.875rem;font-weight:700;color:var(--text);margin-bottom:.75rem">Key Highlights</h3>
      <ul style="display:flex;flex-direction:column;gap:.5rem">
        ${data.results.map(r => `
          <li style="display:flex;align-items:center;gap:.5rem;font-size:.875rem;color:var(--text-2)">
            <span style="width:20px;height:20px;background:rgba(37,99,235,.1);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:.75rem;flex-shrink:0">✓</span>
            ${r}
          </li>
        `).join('')}
      </ul>
    </div>

    <div style="margin-bottom:2rem">
      <h3 style="font-size:.875rem;font-weight:700;color:var(--text);margin-bottom:.75rem">Tech Stack</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${data.tech.map(t => `<span style="font-size:.75rem;font-weight:600;padding:.3rem .875rem;background:rgba(37,99,235,.08);color:var(--primary);border-radius:999px">${t}</span>`).join('')}
      </div>
    </div>

    ${data.url.startsWith('http') ? `
    <a href="${data.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;justify-content:center;display:flex">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      Visit Live Website
    </a>
    ` : `
    <a href="#contact" onclick="closeCaseStudy()" class="btn btn-primary" style="width:100%;justify-content:center;display:flex">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      Contact for Demo / Inquiry
    </a>
    `}
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', false);
  document.body.style.overflow = 'hidden';

  // Close on overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseStudy();
  }, { once: true });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseStudy();
  }, { once: true });
}

function closeCaseStudy() {
  const modal = document.getElementById('caseStudyModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', true);
  document.body.style.overflow = '';
}

// Expose openCaseStudy globally
window.openCaseStudy  = openCaseStudy;
window.closeCaseStudy = closeCaseStudy;

/* ================================================================
   17. FOOTER YEAR
   ================================================================ */
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ================================================================
   18. PHOTO 3D TILT ANIMATION
   ================================================================ */
function initPhotoTilt() {
  const card = document.querySelector('.about-photo-card');
  if (!card) return;

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const angleX = (yc - y) / 8; // Max tilt angle
    const angleY = (x - xc) / 8;

    gsap.to(card, {
      rotateX: angleX,
      rotateY: angleY,
      scale: 1.02,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 800
    });

    const glow = card.querySelector('.photo-glow-border');
    if (glow) {
      const rx = (x / rect.width) * 100;
      const ry = (y / rect.height) * 100;
      glow.style.setProperty('--glow-x', `${rx}%`);
      glow.style.setProperty('--glow-y', `${ry}%`);
    }
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power2.out'
    });
  });
}
