/* ============================================================
   LUMINARY — Custom JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- AOS Init ----
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });


  // ---- Navbar scroll effect ----
  const nav = document.getElementById('mainNav');
  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  // ---- Active nav link highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));


  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Close mobile nav if open
        const bsNav = document.getElementById('navbarContent');
        if (bsNav.classList.contains('show')) {
          bootstrap.Collapse.getInstance(bsNav)?.hide();
        }
      }
    });
  });


  // ---- Counter animation for hero stats ----
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const rawText = el.textContent;
    const num = parseInt(rawText.replace(/\D/g, ''));
    const suffix = rawText.replace(/[\d]/g, '');
    if (isNaN(num)) return;

    let start = 0;
    const duration = 1200;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * num) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }


  // ---- Service card tilt effect ----
  const serviceCards = document.querySelectorAll('.service-card:not(.service-card-cta)');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -5;
      const rotY = ((x - cx) / cx) * 5;
      card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  // ---- Contact form handling ----
  const form = document.getElementById('contactForm');
  const btnText = document.getElementById('btnText');
  const btnLoader = document.getElementById('btnLoader');
  const successMsg = document.getElementById('successMsg');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      // Show loader
      btnText.classList.add('d-none');
      btnLoader.classList.remove('d-none');

      // Simulate async submission
      await new Promise(resolve => setTimeout(resolve, 1800));

      form.classList.add('d-none');
      successMsg.classList.remove('d-none');
    });
  }


  // ---- Cursor glow effect ----
  const cursor = document.createElement('div');
  cursor.id = 'cursorGlow';
  cursor.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    pointer-events: none;
    z-index: 0;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.1s, top 0.1s;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });


  // ---- Work card parallax ----
  const workCards = document.querySelectorAll('.work-card');
  workCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      const overlay = card.querySelector('.work-overlay');
      if (overlay) overlay.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    card.addEventListener('mouseleave', () => {
      const overlay = card.querySelector('.work-overlay');
      if (overlay) overlay.style.transform = '';
    });
  });

});
