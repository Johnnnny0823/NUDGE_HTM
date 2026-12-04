// Nudge Graduation Project Showcase - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initMobileNav();
  initScrollReveal();
  initMascot();
  initLightbox();
});

// 1. Animated Pixel Starfield (HTML5 Canvas)
function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const stars = [];
  const STAR_COUNT = 80;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createStars() {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() < 0.72 ? 2 : 3,
        alpha: Math.random() * 0.55 + 0.2,
        speedY: Math.random() * 0.16 + 0.05,
        twinkle: Math.random() * 0.018 + 0.004,
        gold: Math.random() < 0.28
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.y -= s.speedY;
      if (s.y < -4) {
        s.y = height + 4;
        s.x = Math.random() * width;
      }
      s.alpha += s.twinkle;
      if (s.alpha > 0.85 || s.alpha < 0.15) s.twinkle *= -1;

      ctx.fillStyle = s.gold
        ? `rgba(255, 212, 112, ${s.alpha.toFixed(2)})`
        : `rgba(179, 163, 255, ${s.alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
    }
    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();
  window.addEventListener('resize', () => {
    resize();
    createStars();
  });
}

// 2. Mobile Navigation Toggle
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// 3. Scroll Reveal Animations (exponential ease-out from visible fallback)
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.classList.remove('anim-init');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add('anim-init');
    } else {
      el.classList.add('visible');
    }
    observer.observe(el);
  });
}

// 4. Interactive Pixel Companion Mascot
function initMascot() {
  const sprite = document.getElementById('mascot-sprite');
  const bubble = document.getElementById('mascot-bubble');
  if (!sprite || !bubble) return;

  const quotes = [
    '今天只要完成一小步，就是前進。',
    '專注 25 分鐘，一起守護星光小屋！',
    '雲端帳本確認中，每一分努力都被真實記錄。',
    '自律房裡有夥伴陪你一起往前走！',
    '歡迎點選上方分頁，探索 Nudge 完整生態系。'
  ];
  let idx = 0;

  sprite.addEventListener('click', () => {
    idx = (idx + 1) % quotes.length;
    bubble.textContent = quotes[idx];
    sprite.style.transform = 'scale(1.07)';
    setTimeout(() => {
      sprite.style.transform = '';
    }, 180);
  });
}

// 5. Screenshot Lightbox Modal
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !modalImg) return;

  document.querySelectorAll('[data-lightbox]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      if (!img) return;
      modalImg.src = img.src;
      modalImg.alt = img.alt || '';
      if (modalCap) {
        modalCap.textContent = trigger.getAttribute('data-caption') || img.alt || '';
      }
      modal.classList.add('open');
      if (closeBtn) closeBtn.focus();
    });
  });

  const close = () => modal.classList.remove('open');
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', e => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}
