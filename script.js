/**
 * Ashok Mendonsa — Portfolio Interactions
 * Smooth mouse spotlight, sticky-rail scrollspy, bot-safe email copy, and architecture notes.
 */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // 1. Smooth interpolated mouse spotlight glow across the viewport (left rail + right content)
  if (!prefersReducedMotion && !isTouch) {
    let targetX = window.innerWidth * 0.28;
    let targetY = window.innerHeight * 0.28;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const tickSpotlight = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      root.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--my', `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(tickSpotlight);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!rafId) {
          rafId = requestAnimationFrame(tickSpotlight);
        }
      },
      { passive: true }
    );

    // Subtle local sheen inside hovered cards
    document.querySelectorAll('.card-row').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // 2. Scrollspy for sticky left navigation
  const navLinks = Array.from(document.querySelectorAll('.rail-nav .nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  if (sections.length && navLinks.length) {
    const updateActiveOnScroll = () => {
      const scrollMarker = window.scrollY + Math.min(220, window.innerHeight * 0.3);
      let activeId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          activeId = section.id;
        }
      }

      // If scrolled to the very bottom, highlight last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16) {
        activeId = sections[sections.length - 1].id;
      }

      setActiveNav(activeId);
    };

    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();
  }

  // 3. Client-side assembled email copy (keeps raw email out of static HTML)
  const USER_B64 = 'YXNob2ttZW5kb25zYTI0Njg='; // ashokmendonsa2468
  const HOST_B64 = 'Z21haWwuY29t';             // gmail.com
  const hpInput = document.getElementById('hp-verify');

  function getEmailAddress() {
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

  function handleEmailCopy() {
    const email = getEmailAddress();
    if (!email) return;

    const label = document.getElementById('email-label');
    const footerPreview = document.getElementById('footer-email-preview');
    if (label) label.textContent = email;
    if (footerPreview) footerPreview.textContent = `(${email})`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email}`))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  }

  ['rail-email-btn', 'about-email-btn', 'footer-email-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handleEmailCopy);
  });

  // 4. Architecture Notes Modal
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

  function openArchModal(key) {
    const info = ARCH_NOTES[key];
    if (!info || !modal) return;
    modalEyebrow.textContent = info.eyebrow;
    modalTitle.textContent = info.title;
    modalBody.innerHTML = `
      <p>${info.summary}</p>
      <ul>${info.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  }

  function closeArchModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.arch-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openArchModal(btn.dataset.project));
  });

  if (modalClose) modalClose.addEventListener('click', closeArchModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeArchModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeArchModal();
    }
  });
});
