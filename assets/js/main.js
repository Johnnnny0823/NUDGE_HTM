// Nudge Graduation Project Website - Interactive Scripts (Offline-ready, zero CDN dependency)

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollReveal();
  initLightbox();
  initFocusDemo();
  initAvatarPreview();
});

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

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
    if (rect.top > window.innerHeight * 0.94) {
      el.classList.add('anim-init');
    } else {
      el.classList.add('visible');
    }
    observer.observe(el);
  });
}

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

// Interactive Focus Timer Preview on system03.htm
function initFocusDemo() {
  const display = document.getElementById('focus-demo-time');
  const stateLabel = document.getElementById('focus-demo-state');
  const btnStart = document.getElementById('focus-btn-start');
  const btnPause = document.getElementById('focus-btn-pause');
  const btnReset = document.getElementById('focus-btn-reset');
  if (!display || !btnStart) return;

  let seconds = 25 * 60;
  let timer = null;

  function render() {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    display.textContent = `${m}:${s}`;
  }

  btnStart.addEventListener('click', () => {
    if (timer) return;
    if (stateLabel) stateLabel.textContent = '專注計時中';
    timer = setInterval(() => {
      if (seconds > 0) {
        seconds--;
        render();
      } else {
        clearInterval(timer);
        timer = null;
        if (stateLabel) stateLabel.textContent = '完成一輪專注';
      }
    }, 1000);
  });

  if (btnPause) {
    btnPause.addEventListener('click', () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        if (stateLabel) stateLabel.textContent = '已暫停';
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      seconds = 25 * 60;
      render();
      if (stateLabel) stateLabel.textContent = '準備開始（25 + 5 模式）';
    });
  }
}

// Interactive Character Preview on system07.htm
function initAvatarPreview() {
  const previewImg = document.getElementById('avatar-preview-img');
  const previewName = document.getElementById('avatar-preview-name');
  const previewDesc = document.getElementById('avatar-preview-desc');
  const buttons = document.querySelectorAll('[data-avatar-src]');
  if (!previewImg || !buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      previewImg.src = btn.getAttribute('data-avatar-src');
      if (previewName) previewName.textContent = btn.getAttribute('data-avatar-name') || '';
      if (previewDesc) previewDesc.textContent = btn.getAttribute('data-avatar-desc') || '';
    });
  });
}
