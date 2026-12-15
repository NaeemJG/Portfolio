/* main.js */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     TYPING ANIMATION (no library needed)
     ───────────────────────────────────────── */
  const typedEl  = document.getElementById('typed-text');
  const phrases  = ['Jamil Naeem.', 'Software Developer.', 'Front End Developer.', 'HubSpot Developer.'];
  let phraseIdx  = 0;
  let charIdx    = 0;
  let deleting   = false;
  let loopTimer;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      typedEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        // Pause at end before deleting
        deleting = true;
        loopTimer = setTimeout(type, 1800);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        loopTimer = setTimeout(type, 400);
        return;
      }
    }

    // Typing speed: faster when deleting
    loopTimer = setTimeout(type, deleting ? 45 : 90);
  }

  // Start after hero entrance animation
  setTimeout(type, 1200);


  /* ─────────────────────────────────────────
     NAV — scroll state
     ───────────────────────────────────────── */
  const nav = document.getElementById('nav');

  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });


  /* ─────────────────────────────────────────
     MOBILE NAV TOGGLE
     ───────────────────────────────────────── */
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  toggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });


  /* ─────────────────────────────────────────
     FADE-IN ON SCROLL
     ───────────────────────────────────────── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  // Observe static elements
  document.querySelectorAll('.skill-card, .about-text p, .contact-grid').forEach((el, i) => {
    el.classList.add('fade-in');
    el.dataset.delay = i * 60;
    observer.observe(el);
  });

  // Timeline items (already have fade-in class from HTML)
  document.querySelectorAll('.timeline-item.fade-in').forEach((el, i) => {
    el.dataset.delay = i * 80;
    observer.observe(el);
  });


  /* ─────────────────────────────────────────
     CONTACT FORM (mailto fallback)
     ───────────────────────────────────────── */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    const mailto = `mailto:jnaeemdev@gmail.com`
      + `?subject=${encodeURIComponent('Portfolio Contact from ' + name)}`
      + `&body=${encodeURIComponent('From: ' + name + ' <' + email + '>\n\n' + message)}`;

    window.location.href = mailto;
    note.textContent = 'Opening your email client...';
    form.reset();
  });

});
