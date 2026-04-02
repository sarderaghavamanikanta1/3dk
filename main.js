// ────────────────────────────────────────
// Auto-update footer year
// ────────────────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ────────────────────────────────────────
// "Get Started" button — ripple effect
// ────────────────────────────────────────
document.querySelectorAll('.btn--primary').forEach(btn => {
  btn.addEventListener('click', function (e) {
    // Create ripple element
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      width: 1px; height: 1px;
      transform: scale(0);
      animation: ripple 0.6s linear;
      left: ${e.offsetX}px;
      top:  ${e.offsetY}px;
      pointer-events: none;
    `;

    // Inject keyframes once
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = `
        @keyframes ripple {
          to { transform: scale(300); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// ────────────────────────────────────────
// Intersection Observer — fade-in on scroll
// (ready for content sections you add later)
// ────────────────────────────────────────
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe any element with [data-reveal] attribute
document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

// ────────────────────────────────────────
// Console welcome message
// ────────────────────────────────────────
console.log(
  '%c3D·K%c  Hero + Footer ready. Add your background to #hero-bg!',
  'font-size:18px;font-weight:900;color:#6c63ff;',
  'font-size:13px;color:#aaa;'
);
