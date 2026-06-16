/* ===================================================
   UNLOCKS ENERGY GROUP — Shared JavaScript
   =================================================== */

// ── NAV scroll behaviour ──────────────────────────
const nav = document.getElementById('nav');
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 60);
  if (btt) btt.classList.toggle('show', scrollY > 400);
}, { passive: true });

// ── Mobile menu ───────────────────────────────────
const ham = document.getElementById('ham');
const mob = document.getElementById('mobMenu');
if (ham && mob) {
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mob.classList.toggle('open');
    ham.setAttribute('aria-expanded', mob.classList.contains('open'));
  });
  document.getElementById('mobClose').onclick = closeMob;
}
function closeMob() {
  ham.classList.remove('open');
  mob.classList.remove('open');
  ham.setAttribute('aria-expanded', 'false');
}

// ── AOS scroll animations ─────────────────────────
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = +e.target.dataset.aosDelay || 0;
        setTimeout(() => e.target.classList.add('aos-animate'), delay);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}
document.addEventListener('DOMContentLoaded', initAOS);

// ── FAQ accordion ─────────────────────────────────
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(f => f.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── Counter animation ─────────────────────────────
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target;
    const isDecimal = el.dataset.decimal;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = isDecimal ? (current / 10).toFixed(1) : Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 33);
  });
}

// ── Animated counter trigger ──────────────────────
function initCounters() {
  const section = document.getElementById('statsSection');
  if (!section) return;
  let fired = false;
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) { fired = true; animateCounters(); }
  }, { threshold: 0.3 }).observe(section);
}
document.addEventListener('DOMContentLoaded', initCounters);

// ── Contact form ──────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  if (!btn) return;
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.style.display = 'none';
    const msg = document.getElementById('successMsg');
    if (msg) msg.style.display = 'block';
  }, 1200);
}
