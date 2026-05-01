/* ==========================================================================
   Next Level Tires and Detail — site interactions
   - Mobile nav drawer with body-scroll lock
   - Scroll-shrunken nav
   - Reveal-on-scroll w/ multi-layer fallback
   - Count-up stats (NEVER animates years)
   - Hero word stack rotation
   - GSAP enhancements when available
   ========================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  function openNav() {
    nav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-locked');
  }
  function closeNav() {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-locked');
  }
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.contains('open');
      open ? closeNav() : openNav();
    });
  }
  // Close on link click (mobile drawer)
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 720px)').matches) closeNav();
      });
    });
  }
  // Escape closes drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
  });
  // Resize closes drawer
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && nav.classList.contains('open')) closeNav();
  });

  /* ---------- Scroll-shrunken nav ---------- */
  let lastScroll = 0;
  function onScroll() {
    const y = window.scrollY;
    if (y > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    lastScroll = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  }
  // Layered fallbacks so content can never stay invisible.
  // 1) reveal anything within ~2x viewport after 600ms
  setTimeout(() => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 2) el.classList.add('visible');
    });
  }, 600);
  // 2) force everything visible after 3s no matter what
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('visible'));
  }, 3000);

  /* ---------- Count-up numbers ---------- */
  const counters = document.querySelectorAll('[data-count]');
  function runCount(el) {
    if (el.dataset.done) return;
    const target = parseFloat(el.dataset.count);
    const dur = 1400;
    const start = performance.now();
    const isFloat = !Number.isInteger(target);
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = target * eased;
      el.textContent = isFloat ? v.toFixed(1) : Math.round(v).toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
      else {
        el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString();
        el.dataset.done = '1';
      }
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          runCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => cio.observe(el));
  }
  // Settle counters after 2s in case IO never fires
  setTimeout(() => {
    counters.forEach((el) => {
      if (!el.dataset.done) {
        const target = parseFloat(el.dataset.count);
        const isFloat = !Number.isInteger(target);
        el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString();
        el.dataset.done = '1';
      }
    });
  }, 2000);

  /* ---------- Hero word stack rotation ---------- */
  const stackEl = document.querySelector('[data-stack]');
  if (stackEl && !reduceMotion) {
    const words = JSON.parse(stackEl.dataset.stack);
    let i = 0;
    stackEl.textContent = words[0];
    setInterval(() => {
      i = (i + 1) % words.length;
      stackEl.style.opacity = '0';
      stackEl.style.transform = 'translateY(-12px)';
      setTimeout(() => {
        stackEl.textContent = words[i];
        stackEl.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        stackEl.style.opacity = '1';
        stackEl.style.transform = 'translateY(0)';
      }, 360);
    }, 2400);
    stackEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  }

  /* ---------- GSAP enhancements (parallax + scroll pinning) ---------- */
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero parallax
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
      gsap.to(heroVisual, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }

    // Lane subtle parallax
    document.querySelectorAll('.lane-num').forEach((n) => {
      gsap.to(n, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: n.closest('.lane'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Tier hover lift micro-anim — handled by CSS, but also pulse featured
    const featured = document.querySelector('.tier.featured');
    if (featured) {
      gsap.fromTo(featured,
        { boxShadow: '0 20px 60px rgba(30, 91, 198, 0.20)' },
        {
          boxShadow: '0 28px 80px rgba(30, 91, 198, 0.34)',
          repeat: -1, yoyo: true, duration: 2.2, ease: 'sine.inOut'
        }
      );
    }
  }
})();
