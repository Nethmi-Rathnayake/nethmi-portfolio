/* ══════════════════════════════════════
   PARTICLE BACKGROUND
══════════════════════════════════════ */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x     = Math.random() * canvas.width;
    this.y     = Math.random() * canvas.height;
    this.size  = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(56,189,248,${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });

  // Connect nearby particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 90) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56,189,248,${0.06 * (1 - dist / 90)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ══════════════════════════════════════
   CURSOR GLOW
══════════════════════════════════════ */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
});

/* ══════════════════════════════════════
   NAVBAR SCROLL
══════════════════════════════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  highlightNav();
});

/* ══════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

/* ══════════════════════════════════════
   ACTIVE NAV HIGHLIGHT
══════════════════════════════════════ */
function highlightNav() {
  const scrollY = window.scrollY + 120;
  document.querySelectorAll('section[id]').forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    const inView = scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight;
    link.style.color      = inView ? 'var(--blue-300)' : '';
    link.style.background = inView ? 'rgba(56,189,248,0.08)' : '';
  });
}

/* ══════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════ */
const phrases = [
  'Full-Stack Apps',
  'Secure REST APIs',
  'React Frontends',
  'Spring Boot APIs',
  'Microservices',
  'Next.js Apps',
];
let pi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

(function type() {
  const word = phrases[pi];
  typedEl.textContent = deleting
    ? word.substring(0, --ci)
    : word.substring(0, ++ci);

  if (!deleting && ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
  if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 400); return; }
  setTimeout(type, deleting ? 50 : 85);
})();

/* ══════════════════════════════════════
   INTERSECTION OBSERVER (AOS)
══════════════════════════════════════ */
const aosObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const d = parseInt(e.target.dataset.aosDelay) || 0;
      setTimeout(() => e.target.classList.add('aos-animate'), d);
      aosObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-aos]').forEach(el => aosObs.observe(el));

/* ══════════════════════════════════════
   STAT COUNTER
══════════════════════════════════════ */
function countUp(el) {
  const target = parseInt(el.dataset.target);
  const suffix = '+';
  const dur = 1600;
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const prog = Math.min((ts - start) / dur, 1);
    el.textContent = Math.floor(prog * target) + suffix;
    if (prog < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(countUp);
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObs.observe(heroStats);

/* ══════════════════════════════════════
   SKILL ICON HOVER glow color
══════════════════════════════════════ */
document.querySelectorAll('.skill-icon-wrap').forEach(el => {
  const color = getComputedStyle(el).getPropertyValue('--c').trim();
  if (color) {
    el.addEventListener('mouseenter', () => {
      el.style.setProperty('--c', color);
    });
  }
});

/* ══════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════ */
const form    = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    success.classList.add('show');
    form.reset();
    btn.innerHTML = orig;
    btn.disabled = false;
    setTimeout(() => success.classList.remove('show'), 4500);
  }, 1200);
});

/* ══════════════════════════════════════
   SMOOTH SCROLL
══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
  });
});

/* ══════════════════════════════════════
   PARALLAX BLOBS
══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const b1 = document.querySelector('.blob-1');
  const b2 = document.querySelector('.blob-2');
  if (b1) b1.style.transform = `translate(${s * 0.04}px, ${s * 0.07}px)`;
  if (b2) b2.style.transform = `translate(${-s * 0.03}px, ${-s * 0.05}px)`;
});

/* ══════════════════════════════════════
   TIMELINE CARD hover effect
══════════════════════════════════════ */
document.querySelectorAll('.timeline-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'rgba(56,189,248,0.35)';
    card.style.transform = 'translateX(4px)';
    card.style.transition = 'all 0.3s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
    card.style.transform = '';
  });
});