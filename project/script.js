// ── Marquee ──
  const marqueeItems = [
    'UX design', 'User research', 'Figma', 'Interaction design',
    'Design systems', 'Prototyping', 'Fintech', 'SaaS', 'Mobile',
    'Usability testing', 'Information architecture', 'Product strategy'
  ];
  const track = document.getElementById('marquee');
  const doubled = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  track.innerHTML = doubled.map(t => `<span class="marquee-item">${t}</span>`).join('');

  // ── Dark Mode ──
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  themeToggles.forEach(btn => {
    btn.addEventListener('click', async () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';

      themeToggles.forEach(b => b.classList.add('animating'));

      function applyTheme() {
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
      }

      if (document.startViewTransition) {
        await document.startViewTransition(applyTheme).ready;
      } else {
        applyTheme();
      }

      setTimeout(() => themeToggles.forEach(b => b.classList.remove('animating')), 400);
    });
  });

  // ── Bottom Nav Active ──
  const navItems = document.querySelectorAll('.mobile-nav-item');

  const navObserver = new IntersectionObserver((entries) => {
    let current = '';
    entries.forEach(entry => {
      if (entry.isIntersecting) current = entry.target.id;
    });
    if (current) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.section === current);
      });
    }
  }, { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' });

  document.querySelectorAll('section[id]').forEach(s => navObserver.observe(s));

  // Smooth scroll for bottom nav links only
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (!href) return;
    item.addEventListener('click', e => {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Contact Form Toast ──
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
    this.reset();
  });

  // ── Scroll Reveal ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.project-card, .service-card, .about-bio, .contact-big, .about-image').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.55s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1)';
    observer.observe(el);
  });

  // ── Cursor Glow ──
  const glow = document.getElementById('cursorGlow');
  let glowTimer;

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    glow.classList.add('visible');
    clearTimeout(glowTimer);
    glowTimer = setTimeout(() => glow.classList.remove('visible'), 500);
  });

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('visible');
  });

  // ── Counter Animation ──
  const counters = document.querySelectorAll('.count-up');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 1200;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = current;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // ── Meta Items Staggered Reveal ──
  const metaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.meta-item');
        items.forEach((item, i) => {
          item.style.transitionDelay = `${i * 0.06}s`;
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        });
        metaObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.meta-group').forEach(el => {
    el.querySelectorAll('.meta-item').forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-10px)';
      item.style.transition = 'opacity 0.45s cubic-bezier(0.16,1,0.3,1), transform 0.45s cubic-bezier(0.16,1,0.3,1)';
    });
    metaObserver.observe(el);
  });

  // ── About Modal ──
  const aboutImage = document.getElementById('aboutImage');
  const modal = document.getElementById('aboutModal');
  const modalClose = document.getElementById('modalClose');
  const video = document.getElementById('aboutVideo');

  if (aboutImage && modal) {
    aboutImage.addEventListener('click', () => {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (video) video.play().catch(() => {});
    });

    function closeModal() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
      if (video) { video.pause(); video.currentTime = 0; }
    }

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }