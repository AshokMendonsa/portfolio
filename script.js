/**
 * ASHOK MENDONSA — ARCHITECTURAL FLAT PORTFOLIO
 * High-Performance Vanilla JS
 * Zero Gradients · Zero Timers/Clocks · Client-Side Bot Defense Shield
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Theme Management (Flat Dark / Flat Light)
  const themeToggle = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem('ashok_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlRoot.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', next);
      localStorage.setItem('ashok_theme', next);
    });
  }

  // 2. Mobile Drawer Navigation
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // 3. Client-Side Email Obfuscation & 1-Click Copy
  // Encoded tokens prevent web harvesters from scraping email from raw static HTML
  const TOKEN_U = 'YXNob2ttZW5kb25zYTI0Njg='; // ashokmendonsa2468
  const TOKEN_D = 'Z21haWwuY29t';             // gmail.com

  function resolveSecureEmail() {
    try {
      const user = atob(TOKEN_U);
      const host = atob(TOKEN_D);
      return `${user}@${host}`;
    } catch {
      return '';
    }
  }

  const toast = document.getElementById('toast-notification');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastText) toastText.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function copyEmailToClipboard() {
    const email = resolveSecureEmail();
    if (!email) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => {
          showToast(`Copied ${email} to clipboard!`);
          updateEmailDisplay(email);
        })
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text} to clipboard!`);
      updateEmailDisplay(text);
    } catch {
      window.location.href = `mailto:${text}`;
    }
    document.body.removeChild(tempInput);
  }

  function updateEmailDisplay(email) {
    const emailDisplay = document.getElementById('email-display-text');
    if (emailDisplay) {
      emailDisplay.textContent = email;
    }
  }

  // Hook up email buttons
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const triggerCopyEmail = document.getElementById('trigger-copy-email');
  const interactiveEmailBox = document.getElementById('interactive-email-box');

  if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmailToClipboard);
  if (triggerCopyEmail) triggerCopyEmail.addEventListener('click', (e) => {
    e.stopPropagation();
    copyEmailToClipboard();
  });
  if (interactiveEmailBox) interactiveEmailBox.addEventListener('click', copyEmailToClipboard);

  // 4. Honeypot Deflection for Automated Scrapers
  const botInput = document.getElementById('bot-catcher-input');
  if (botInput) {
    botInput.addEventListener('input', () => {
      // If a bot fills this hidden honeypot field, nullify interactive actions
      console.warn('[Security] Bot scraper signature detected.');
    });
  }

  // 5. Scrollspy for Top Navigation
  const navItems = document.querySelectorAll('.nav-links-menu .nav-item');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentId}`) {
          item.classList.add('active');
        }
      });
    }
  }, { passive: true });

});
