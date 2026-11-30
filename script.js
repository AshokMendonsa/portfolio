/**
 * Ashok Mendonsa — Portfolio Interactions
 * Dual-tone mouse spotlight, theme toggle, project filters, 5-language greeting, and bot-safe email copy.
 */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // 1. Theme toggle (Dark / Light)
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('ashok_theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ashok_theme', next);
    });
  }

  // 2. Smooth elastic mouse pointer (spotlight + velocity-stretched ring + click ripple + magnetic pull)
  if (!prefersReducedMotion && !isTouch) {
    const ring = document.getElementById('cursor-ring');
    const dot = document.getElementById('cursor-dot');

    let targetX = window.innerWidth * 0.32;
    let targetY = window.innerHeight * 0.28;
    let spotX = targetX;
    let spotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let pressScale = 1;
    let targetPressScale = 1;
    let visible = false;
    let rafId = null;

    const tick = () => {
      spotX += (targetX - spotX) * 0.16;
      spotY += (targetY - spotY) * 0.16;
      root.style.setProperty('--mx', `${spotX.toFixed(1)}px`);
      root.style.setProperty('--my', `${spotY.toFixed(1)}px`);

      dotX += (targetX - dotX) * 0.42;
      dotY += (targetY - dotY) * 0.42;

      const prevRingX = ringX;
      const prevRingY = ringY;
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;
      pressScale += (targetPressScale - pressScale) * 0.28;

      if (dot) {
        dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0) scale(${pressScale.toFixed(3)})`;
      }

      if (ring) {
        const vx = ringX - prevRingX;
        const vy = ringY - prevRingY;
        const speed = Math.hypot(vx, vy);
        const stretch = Math.min(speed * 0.028, 0.36);
        const angle = speed > 0.2 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0;
        const sx = (1 + stretch) * pressScale;
        const sy = (1 - stretch * 0.42) * pressScale;
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }

      const moving =
        Math.abs(targetX - ringX) > 0.2 ||
        Math.abs(targetY - ringY) > 0.2 ||
        Math.abs(targetPressScale - pressScale) > 0.005;

      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
          visible = true;
          spotX = ringX = dotX = targetX;
          spotY = ringY = dotY = targetY;
          if (ring) ring.classList.add('is-visible');
          if (dot) dot.classList.add('is-visible');
        }
        const interactive = e.target.closest('a, button, .bento-card, .project-card, .cred-card');
        if (ring) ring.classList.toggle('is-hovering', Boolean(interactive));
        if (dot) dot.classList.toggle('is-hovering', Boolean(interactive));
        ensureLoop();
      },
      { passive: true }
    );

    window.addEventListener('pointerdown', (e) => {
      targetPressScale = 0.78;
      ensureLoop();

      const ripple = document.createElement('span');
      ripple.className = 'cursor-ripple';
      ripple.style.setProperty('--rx', `${e.clientX}px`);
      ripple.style.setProperty('--ry', `${e.clientY}px`);
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });

    window.addEventListener('pointerup', () => {
      targetPressScale = 1;
      ensureLoop();
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      if (ring) ring.classList.remove('is-visible');
      if (dot) dot.classList.remove('is-visible');
    });

    // Magnetic micro-pull on pill buttons
    document.querySelectorAll('.btn-primary-pill, .btn-secondary-pill, .theme-btn, .filter-chip').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Localized light sheen inside cards
    document.querySelectorAll('.bento-card, .project-card, .cred-card, .tool-panel, .lang-widget').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--cx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--cy', `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // 3. Scrollspy for sticky left navigation
  const navLinks = Array.from(document.querySelectorAll('.rail-nav .nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if (sections.length && navLinks.length) {
    const updateNav = () => {
      const marker = window.scrollY + Math.min(220, window.innerHeight * 0.3);
      let activeId = sections[0].id;

      for (const sec of sections) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16) {
        activeId = sections[sections.length - 1].id;
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  // 4. Project domain filters
  const filterBtns = document.querySelectorAll('.filter-chip');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.domain === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 5. Interactive 5-language greeting switcher
  const langBtns = document.querySelectorAll('.lang-btn');
  const langGreeting = document.getElementById('lang-greeting');
  const langProficiency = document.getElementById('lang-proficiency');

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      langBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (langGreeting) langGreeting.textContent = btn.dataset.msg;
      if (langProficiency) langProficiency.textContent = btn.dataset.lvl;
    });
  });

  // 6. Client-side assembled email copy
  const USER_B64 = 'YXNob2ttZW5kb25zYTI0Njg='; // ashokmendonsa2468
  const HOST_B64 = 'Z21haWwuY29t';             // gmail.com
  const hpInput = document.getElementById('hp-verify');

  function getEmail() {
    if (hpInput && hpInput.value.trim() !== '') return '';
    try {
      return `${atob(USER_B64)}@${atob(HOST_B64)}`;
    } catch {
      return '';
    }
  }

  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function copyEmail() {
    const email = getEmail();
    if (!email) return;

    const railText = document.getElementById('rail-email-text');
    const footerText = document.getElementById('footer-email-label');
    if (railText) railText.textContent = email;
    if (footerText) footerText.textContent = email;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email}`))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  }

  ['rail-email-btn', 'footer-email-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', copyEmail);
  });

  // 7. Architecture notes modal
  const ARCH_NOTES = {
    freshcart: {
      eyebrow: 'Android · Team Lead',
      title: 'FreshCart — Grocery Delivery & Admin Suite',
      summary:
        'Split into a customer shopping client and an operations/support app so store admins can manage inventory and orders independently.',
      bullets: [
        '<strong>State & Lifecycle:</strong> Built with MVVM ViewModels and LiveData so cart counts and search filters survive configuration changes cleanly.',
        '<strong>Offline Cart Resilience:</strong> Indexed SQLite / Room persistence keeps cart state intact across restarts and syncs against live inventory on checkout.',
        '<strong>Threading & Team Flow:</strong> Offloaded database and REST calls to background threads and coordinated feature branches via pull requests on GitHub.'
      ]
    },
    furniture: {
      eyebrow: 'Full-Stack · Solo Build',
      title: 'Bespoke Furniture E-Commerce Platform',
      summary:
        'Built end to end without heavy frameworks to stay close to HTTP sessions, SQL normalization, and automated catalog tooling.',
      bullets: [
        '<strong>Database Integrity:</strong> 3NF-normalized MySQL tables for categories, finishes, customers, and line items with foreign-key constraints.',
        '<strong>Request Security:</strong> Parameterized PHP PDO statements, server-side input sanitization, and session-scoped cart/auth state.',
        '<strong>Python Batch Pipeline:</strong> Helper scripts validate CSV/catalog feeds and push clean inventory updates in batches.'
      ]
    },
    freelancer: {
      eyebrow: 'BCA Capstone · 3-Developer Team',
      title: 'Freelancer Job Board & Hiring Portal',
      summary:
        'A two-sided job board built by a three-person team where clients post scoped briefs and freelancers submit proposals.',
      bullets: [
        '<strong>Role Separation:</strong> Django views and session middleware isolate client job management from freelancer proposal dashboards.',
        '<strong>Document Schema:</strong> MongoDB collections store flexible skill tags, job posts, and proposal status history.',
        '<strong>Team Delivery:</strong> Divided frontend templates, backend endpoints, and database integration cleanly across Git branches.'
      ]
    },
    edupulse: {
      eyebrow: 'Analytics & ML',
      title: 'EduPulse AI — Academic Risk & Pattern Detection',
      summary:
        'Early-warning academic analytics workflow designed to surface struggling students from formative assessments before final exams.',
      bullets: [
        '<strong>Preprocessing:</strong> Pandas and NumPy pipeline normalizes attendance, quiz scores, and assignment completion across 5,000+ records.',
        '<strong>Modeling & Validation:</strong> Scikit-Learn supervised classifiers evaluated with K-Fold cross-validation and precision/recall checks.',
        '<strong>Actionable Output:</strong> Stratifies learners into clear intervention tiers so faculty can follow up early.'
      ]
    }
  };

  const modal = document.getElementById('arch-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  function openModal(key) {
    const info = ARCH_NOTES[key];
    if (!info || !modal) return;
    modalEyebrow.textContent = info.eyebrow;
    modalTitle.textContent = info.title;
    modalBody.innerHTML = `<p>${info.summary}</p><ul>${info.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.arch-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
  });
});
