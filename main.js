/* ======================================
ZAIKA — SHARED JAVASCRIPT (main.js)
====================================== */

/* ---- Navbar: hamburger + scroll ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const navbar    = document.getElementById('navbar');

if (hamburger && navLinks) {
hamburger.addEventListener('click', () => {
hamburger.classList.toggle('active');
navLinks.classList.toggle('open');
});
// Close menu if clicking outside
document.addEventListener('click', (e) => {
if (!navbar.contains(e.target)) {
hamburger.classList.remove('active');
navLinks.classList.remove('open');
closeDropdown();
}
});
}

window.addEventListener('scroll', () => {
if (navbar) {
navbar.classList.toggle('scrolled', window.scrollY > 40);
}
});

/* ---- Services dropdown (+ / − toggle) ---- */
const serviceToggle   = document.getElementById('serviceToggle');
const serviceDropdown = document.getElementById('serviceDropdown');

function closeDropdown() {
if (serviceDropdown && serviceToggle) {
serviceDropdown.classList.remove('open');
serviceToggle.textContent = '＋';
}
}

if (serviceToggle && serviceDropdown) {
serviceToggle.addEventListener('click', (e) => {
e.preventDefault();
e.stopPropagation();
const isOpen = serviceDropdown.classList.toggle('open');
serviceToggle.textContent = isOpen ? '－' : '＋';
});
}

/* ---- Scroll reveal ---- */
function initReveal() {
const items = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('visible');
io.unobserve(entry.target);
}
});
}, { threshold: 0.12 });
items.forEach(el => io.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);

/* ---- Gallery Lightbox ---- */
function initLightbox() {
const lb     = document.getElementById('lightbox');
const lbImg  = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
if (!lb) return;
document.querySelectorAll('.gallery-item img').forEach(img => {
img.parentElement.addEventListener('click', () => {
lbImg.src = img.src;
lb.classList.add('open');
});
});
lbClose && lbClose.addEventListener('click', () => lb.classList.remove('open'));
lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });
}
document.addEventListener('DOMContentLoaded', initLightbox);

/* ---- Services Page: accordion +/- ---- */
function initServiceAccordion() {
document.querySelectorAll('.service-header').forEach(header => {
header.addEventListener('click', () => {
const item   = header.closest('.service-item');
const body   = item.querySelector('.service-body');
const toggle = header.querySelector('.service-toggle');
const isOpen = body.classList.contains('open');

// close all
document.querySelectorAll('.service-body').forEach(b => b.classList.remove('open'));
document.querySelectorAll('.service-toggle').forEach(t => { t.textContent = '＋'; t.classList.remove('minus'); });

if (!isOpen) {
body.classList.add('open');
toggle.textContent = '－';
toggle.classList.add('minus');
}
});
});
}
document.addEventListener('DOMContentLoaded', initServiceAccordion);

/* ---- Menu Tabs ---- */
function initMenuTabs() {
const tabs = document.querySelectorAll('.menu-tab');
if (!tabs.length) return;
tabs.forEach(tab => {
tab.addEventListener('click', () => {
tabs.forEach(t => t.classList.remove('active'));
document.querySelectorAll('.menu-category').forEach(c => c.classList.remove('active'));
tab.classList.add('active');
const cat = document.getElementById('cat-' + tab.dataset.cat);
if (cat) cat.classList.add('active');
});
});
}
document.addEventListener('DOMContentLoaded', initMenuTabs);

/* ---- Contact form: basic validation ---- */
function initContactForm() {
const form = document.getElementById('contactForm');
if (!form) return;
form.addEventListener('submit', (e) => {
e.preventDefault();
const name = form.querySelector('[name="name"]').value.trim();
const email = form.querySelector('[name="email"]').value.trim();
if (!name || !email) { alert('Please fill in all required fields.'); return; }
const btn = form.querySelector('button[type="submit"]');
btn.textContent = '✓ Message Sent!';
btn.style.background = '#2e7d32';
setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; form.reset(); }, 3000);
});
}
document.addEventListener('DOMContentLoaded', initContactForm);

/* ---- Counter animation for stats ---- */
function animateCounters() {
document.querySelectorAll('.stat-num[data-target]').forEach(el => {
const target = +el.dataset.target;
let current = 0;
const step = Math.ceil(target / 60);
const timer = setInterval(() => {
current += step;
if (current >= target) { el.textContent = el.dataset.suffix ? target + el.dataset.suffix : target + '+'; clearInterval(timer); }
else el.textContent = current + (el.dataset.suffix || '+');
}, 20);
});
}
const statsSection = document.querySelector('.stats-strip');
if (statsSection) {
const io = new IntersectionObserver((entries) => {
entries.forEach(e => { if (e.isIntersecting) { animateCounters(); io.disconnect(); } });
}, { threshold: 0.3 });
io.observe(statsSection);
}