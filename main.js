// ==============================
// SURYA RAJPUT — PORTFOLIO JS
// ==============================

// ---- TERMINAL TYPEWRITER ----
const lines = [
  { text: '$ whoami', class: 't-muted' },
  { text: 'surya_rajput', class: '' },
  { text: '$ cat skills.txt', class: 't-muted' },
  { text: 'C · Python · HTML · CSS · IoT', class: 't-white' },
  { text: '$ echo $PASSION', class: 't-muted' },
  { text: '"Building things that matter"', class: 't-purple' },
  { text: '$ status', class: 't-muted' },
  { text: '✓  Open to opportunities', class: '' },
  { text: '', class: '' },
];

const terminal = document.getElementById('terminal-text');
let lineIdx = 0, charIdx = 0;

function typeTerminal() {
  if (!terminal) return;
  if (lineIdx >= lines.length) {
    // Add blinking cursor at end
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    terminal.appendChild(cursor);
    return;
  }
  const line = lines[lineIdx];
  if (charIdx === 0) {
    const el = document.createElement('div');
    el.className = line.class || 'accent';
    el.id = `tl-${lineIdx}`;
    terminal.appendChild(el);
  }
  const el = document.getElementById(`tl-${lineIdx}`);
  if (el && charIdx < line.text.length) {
    el.textContent += line.text[charIdx];
    charIdx++;
    setTimeout(typeTerminal, 35);
  } else {
    lineIdx++;
    charIdx = 0;
    setTimeout(typeTerminal, line.text ? 300 : 100);
  }
}
setTimeout(typeTerminal, 800);

// ---- SCROLL ANIMATION ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-animate], .timeline-item').forEach(el => {
  observer.observe(el);
});

// ---- NAV SCROLL HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });

  // Navbar background
  const nav = document.getElementById('navbar');
  nav.style.background = window.scrollY > 50
    ? 'rgba(10,10,15,0.98)'
    : 'rgba(10,10,15,0.85)';
});

// ---- MOBILE HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  const open = navLinksEl.style.display === 'flex';
  navLinksEl.style.display = open ? 'none' : 'flex';
  navLinksEl.style.flexDirection = 'column';
  navLinksEl.style.position = 'absolute';
  navLinksEl.style.top = '60px';
  navLinksEl.style.right = '5vw';
  navLinksEl.style.background = 'var(--surface)';
  navLinksEl.style.border = '1px solid var(--border)';
  navLinksEl.style.borderRadius = '12px';
  navLinksEl.style.padding = '1rem 2rem';
  navLinksEl.style.gap = '1rem';
});

// ---- CONTACT FORM (mailto fallback) ----
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fname').value;
  const email = document.getElementById('femail').value;
  const message = document.getElementById('fmessage').value;

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.open(`mailto:r11surya@gmail.com?subject=${subject}&body=${body}`);

  document.getElementById('formNote').textContent = '✓ Opening your mail client...';
  form.reset();
});

// ---- SMOOTH ANCHOR SCROLL (offset for fixed nav) ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile menu
      if (window.innerWidth <= 900) navLinksEl.style.display = 'none';
    }
  });
});
