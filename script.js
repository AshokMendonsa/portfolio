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

  // 2. Smooth interpolated mouse spotlight across sticky left rail + right content
  if (!prefersReducedMotion && !isTouch) {
    let targetX = window.innerWidth * 0.32;
    let targetY = window.innerHeight * 0.28;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      root.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--my', `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );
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
