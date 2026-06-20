/* ============================================================
   LUXECART PORTFOLIO — portfolio.js
   Complete Interactive Portfolio JavaScript
   ============================================================ */

'use strict';

/* ─── NAVIGATION ─────────────────────────────────────────────── */
const nav = document.getElementById('portfolio-nav');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const allNavLinks = document.querySelectorAll('.nav-link');

// Scroll-based navbar state
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  updateActiveNav();
}, { passive: true });

// Mobile hamburger toggle
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.innerHTML = navLinks.classList.contains('open')
    ? '<i class="bi bi-x-lg"></i>'
    : '<i class="bi bi-list"></i>';
});

// Close mobile nav on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.innerHTML = '<i class="bi bi-list"></i>';
  });
});

// Active nav link based on scroll position
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      allNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* ─── ANIMATED STAT COUNTER ──────────────────────────────────── */
function animateCounter(element, target, duration = 1500) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * (target - start) + start);
    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

// Trigger stat counters when hero is visible
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
      });
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);

/* ─── SCROLL-TRIGGERED REVEAL ANIMATIONS ─────────────────────── */
const revealObserverOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

// Generic reveal for elements with class 'timeline-card', 'skill-card', 'achievement-item'
const revealElements = document.querySelectorAll(
  '.timeline-card, .skill-card, .achievement-item, .highlight-item, .feature-showcase-card, .next-tech-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling elements
      const siblings = Array.from(entry.target.parentElement.children);
      const delay = siblings.indexOf(entry.target) * 80;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, revealObserverOptions);

revealElements.forEach(el => revealObserver.observe(el));

/* ─── SKILL PROGRESS BARS ────────────────────────────────────── */
const skillFills = document.querySelectorAll('.skill-level-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const targetWidth = entry.target.getAttribute('data-width');
      entry.target.style.width = `${targetWidth}%`;
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ─── WEEK PROGRESS BARS (About section) ─────────────────────── */
const weekProgressBars = document.querySelectorAll('.week-progress');

const weekBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetWidth = bar.style.width || '100%';
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          bar.style.width = targetWidth;
        });
      });
      weekBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.8 });

weekProgressBars.forEach(bar => weekBarObserver.observe(bar));

/* ─── CONTACT FORM VALIDATION ────────────────────────────────── */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  // Field references
  const fields = {
    name:    { el: document.getElementById('contact-name'),         err: document.getElementById('name-error') },
    email:   { el: document.getElementById('contact-email-input'),  err: document.getElementById('email-error') },
    subject: { el: document.getElementById('contact-subject'),      err: document.getElementById('subject-error') },
    message: { el: document.getElementById('contact-message'),      err: document.getElementById('message-error') },
  };

  // Validators
  const validators = {
    name:    v => v.trim().length >= 2        ? '' : 'Please enter your full name (at least 2 characters).',
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    subject: v => v.trim().length >= 3        ? '' : 'Please enter a subject (at least 3 characters).',
    message: v => v.trim().length >= 10       ? '' : 'Please enter a message (at least 10 characters).',
  };

  // Show field error
  function showError(key, message) {
    fields[key].el.classList.add('error');
    fields[key].err.textContent = message;
  }

  // Clear field error
  function clearError(key) {
    fields[key].el.classList.remove('error');
    fields[key].err.textContent = '';
  }

  // Validate single field on blur
  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('blur', () => {
      const err = validators[key](fields[key].el.value);
      if (err) showError(key, err);
      else clearError(key);
    });

    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.classList.contains('error')) {
        const err = validators[key](fields[key].el.value);
        if (!err) clearError(key);
      }
    });
  });

  // Validate all fields
  function validateAll() {
    let valid = true;
    Object.keys(fields).forEach(key => {
      const err = validators[key](fields[key].el.value);
      if (err) {
        showError(key, err);
        valid = false;
      } else {
        clearError(key);
      }
    });
    return valid;
  }

  // Form submit
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateAll()) {
      // Simulate sending
      const submitBtn = document.getElementById('contact-submit');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-send-fill"></i> Send Message';
        submitBtn.disabled = false;
        contactForm.reset();
        formSuccess.classList.add('show');

        setTimeout(() => {
          formSuccess.classList.remove('show');
        }, 5000);
      }, 1500);
    }
  });
}

/* ─── SMOOTH SCROLL WITH OFFSET ──────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = nav ? nav.offsetHeight : 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

/* ─── HERO CARD PARALLAX (subtle) ───────────────────────────── */
const heroCardStack = document.querySelector('.hero-card-stack');
if (heroCardStack) {
  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 900) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    heroCardStack.style.transform = `perspective(1000px) rotateY(${x * 0.5}deg) rotateX(${-y * 0.3}deg)`;
  });

  document.addEventListener('mouseleave', () => {
    heroCardStack.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  });
}

/* ─── CERTIFICATE SHINE EFFECT ───────────────────────────────── */
const certFrame = document.getElementById('certificate-frame');
if (certFrame) {
  certFrame.addEventListener('mousemove', (e) => {
    const rect = certFrame.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    certFrame.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg) scale(1.01)`;
    certFrame.style.boxShadow = `${-x * 12}px ${y * 8}px 40px rgba(44,54,57,0.18)`;
  });

  certFrame.addEventListener('mouseleave', () => {
    certFrame.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    certFrame.style.boxShadow = '';
  });
}

/* ─── ACHIEVEMENT ITEMS STAGGERED ANIMATION ──────────────────── */
const achievementItems = document.querySelectorAll('.achievement-item');
const achievementObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.getAttribute('id')?.replace('ach-', '') || '1', 10) * 100;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      achievementObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

achievementItems.forEach(item => achievementObserver.observe(item));

/* ─── CAPSTONE FEATURE CARD HOVER RIPPLE ─────────────────────── */
document.querySelectorAll('.capstone-feature').forEach(card => {
  card.addEventListener('click', function () {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);
  });
});

/* ─── TYPING EFFECT FOR HERO TITLE (optional enhancement) ────── */
// Already handled by CSS animation — no JS needed

/* ─── SECTION ENTRANCE TRANSITIONS ──────────────────────────── */
const sectionHeaders = document.querySelectorAll('.section-header');
const headerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      headerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

sectionHeaders.forEach(header => {
  header.style.opacity = '0';
  header.style.transform = 'translateY(24px)';
  header.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  headerObserver.observe(header);
});

/* ─── BROWSER MOCKUP DEMO ANIMATION ──────────────────────────── */
const mockProducts = document.querySelectorAll('.mock-product');
if (mockProducts.length) {
  // Subtle pulse animation cycling through products
  let activeIdx = 0;
  setInterval(() => {
    mockProducts.forEach((p, i) => {
      p.style.transform = i === activeIdx ? 'scale(1.04)' : 'scale(1)';
      p.style.transition = '0.4s ease';
    });
    activeIdx = (activeIdx + 1) % mockProducts.length;
  }, 1800);
}

/* ─── FOOTER YEAR (future-proof) ─────────────────────────────── */
const footerYear = document.querySelector('.footer-bottom > span');
if (footerYear) {
  footerYear.textContent = footerYear.textContent.replace('2026', new Date().getFullYear().toString());
}

/* ─── LAZY IMAGE LOADING (if images added later) ─────────────── */
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imageObserver.observe(img));
}

/* ─── INIT ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Trigger nav active state on load
  updateActiveNav();

  // Ensure week progress bars start at 0 and animate on scroll
  weekProgressBars.forEach(bar => {
    bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
  });

  console.log('%c✦ LuxeCart Portfolio', 'color: #A27B5C; font-size: 16px; font-weight: bold;');
  console.log('%cBuilt by a QWT Front-End Internship Graduate | June 2026', 'color: #6B7280; font-size: 12px;');
});
