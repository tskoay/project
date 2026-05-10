// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navLinks   = document.querySelector('.nav-links');
const navCta     = document.querySelector('.nav-cta');

hamburger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:72px;left:0;right:0;background:#fff;padding:16px 24px;border-bottom:1px solid #D1D5DB;gap:4px;z-index:99';
  navCta.style.display   = open ? '' : 'block';
  if (!open) navCta.style.cssText = 'display:block;margin:8px 24px 16px;';
});

// Smooth active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Request Sent! We\'ll be in touch soon.';
  btn.disabled = true;
  btn.style.background = '#16a34a';
  btn.style.borderColor = '#16a34a';
});

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.service-card, .step, .testimonial-card, .why-card');
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 60}ms`;
      entry.target.classList.add('fade-in');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  fadeObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in, [style*="opacity: 0"]').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
});
