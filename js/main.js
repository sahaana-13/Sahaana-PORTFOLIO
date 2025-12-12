// main.js: hamburger, smooth scroll, typewriter, IntersectionObserver fade-up, skill bars, form validation, blobs subtle parallax
document.addEventListener('DOMContentLoaded', function () {

  /* HAMBURGER */
  const html = document.documentElement;
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  hamburger.addEventListener('click', () => {
    html.classList.toggle('nav-open');
  });

  /* SMOOTH SCROLL */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const t = document.querySelector(href);
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); html.classList.remove('nav-open'); }
      }
    });
  });

  /* TYPEWRITER: single line text "Aspiring Software Engineer" then stop with cursor */
  const target = document.getElementById('typewriter');
  const text = 'Aspiring Software Engineer';
  let i = 0;
  const cursorChar = '|';
  (function type() {
    if (i <= text.length) {
      target.textContent = text.slice(0, i) + cursorChar;
      i++;
      setTimeout(type, 70);
    } else {
      // remove cursor after finish
      setTimeout(() => target.textContent = text, 300);
    }
  })();

  /* INTERSECTION OBSERVER: reveal fade-up */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.fade-up').forEach(el => io.observe(el));
  document.querySelectorAll('.fade-slide').forEach(el => io.observe(el));


  /* SKILL BARS: animate on intersection */
  const fills = document.querySelectorAll('.skill-fill');
  const ioSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const v = el.getAttribute('data-fill') || '60';
        el.style.width = v + '%';
        ioSkills.unobserve(el);
      }
    });
  }, { threshold: 0.28 });
  fills.forEach(f => ioSkills.observe(f));

  /* FLOATING BLOBS PARALLAX */
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX, y = e.clientY;
    blobs.forEach((b, idx) => {
      const speed = (idx + 1) * 0.02;
      b.style.transform = `translate(${(x - window.innerWidth / 2) * speed}px, ${(y - window.innerHeight / 2) * speed}px)`;
    });
  });

  /* PROFILE FLOAT subtle */
  const profile = document.querySelector('.profile-img');
  if (profile) {
    let t = 0;
    setInterval(() => { profile.style.transform = `translateY(${Math.sin(t) * 6}px)`; t += 0.08; }, 80);
  }

  /* CONTACT FORM VALIDATION (simple demo) */
  const form = document.getElementById('contactForm');
  if (form) {
    const alertEl = document.getElementById('formAlert');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        alertEl.textContent = 'Please complete all fields.';
        alertEl.style.color = '#f87171';
        return;
      }
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(email)) {
        alertEl.textContent = 'Please enter a valid email.';
        alertEl.style.color = '#f87171';
        return;
      }
      alertEl.style.color = '#34d399';
      alertEl.textContent = 'Thanks — message is ready (demo).';
      form.reset();
    });
  }

});
const text = "Aspiring Software Engineer";
function toggleProject(card) {
  card.classList.toggle('active');
}
