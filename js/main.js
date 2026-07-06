/* ============================================================================
   AxleUp Auto & Garage — Main JavaScript
   Navigation | Animations | Counters | Forms | Accordion | Gallery Filter
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     NAVBAR — Sticky Scroll + Active State
     ============================================================ */
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Mark active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Navbar scroll effect
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // initial check

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileMenu?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu on outside click
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      hamburger?.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ============================================================
     INTERSECTION OBSERVER — Scroll Animations
     ============================================================ */
  const animatedEls = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animatedEls.forEach(el => observer.observe(el));

  /* ============================================================
     COUNTER ANIMATION — Stats Bar
     ============================================================ */
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  const animateCounter = (el) => {
    const target = el.getAttribute('data-count');
    const isDecimal = target.includes('.');
    const numericTarget = parseFloat(target);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 2000;
    const start = performance.now();

    const step = (timestamp) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericTarget * eased;

      el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + (isDecimal ? numericTarget.toFixed(1) : numericTarget.toLocaleString()) + suffix;
      }
    };
    requestAnimationFrame(step);
  };

  const statsSection = document.querySelector('.stats-bar');
  if (statsSection && counters.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          counters.forEach(counter => animateCounter(counter));
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  /* ============================================================
     BACK TO TOP BUTTON
     ============================================================ */
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', window.scrollY > 500);
    }
  }, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     TESTIMONIALS CAROUSEL — Auto Scroll
     ============================================================ */
  const track = document.querySelector('.testimonials-track');
  if (track) {
    let autoScroll;
    const startAutoScroll = () => {
      autoScroll = setInterval(() => {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: 360 + 24, behavior: 'smooth' });
        }
      }, 4000);
    };

    startAutoScroll();
    track.addEventListener('mouseenter', () => clearInterval(autoScroll));
    track.addEventListener('mouseleave', startAutoScroll);
    track.addEventListener('touchstart', () => clearInterval(autoScroll), { passive: true });
  }

  /* ============================================================
     SERVICE ACCORDION (Services Page)
     ============================================================ */
  document.querySelectorAll('.service-detail-header').forEach(header => {
    header.addEventListener('click', () => {
      const card = header.closest('.service-detail-card');
      const isOpen = card.classList.contains('open');

      // Close all
      document.querySelectorAll('.service-detail-card').forEach(c => c.classList.remove('open'));

      // Open clicked if it was closed
      if (!isOpen) {
        card.classList.add('open');
      }
    });
  });

  /* ============================================================
     FAQ ACCORDION (Contact Page)
     ============================================================ */
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ============================================================
     GALLERY FILTER (Gallery Page)
     ============================================================ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = '';
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ============================================================
     REVIEW FILTER (Testimonials Page)
     ============================================================ */
  const reviewFilterBtns = document.querySelectorAll('.review-filter-btn');
  const reviewCards = document.querySelectorAll('.review-card');

  reviewFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      reviewFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      reviewCards.forEach(card => {
        const platform = card.getAttribute('data-platform');
        card.style.display = (filter === 'all' || platform === filter) ? '' : 'none';
      });
    });
  });

  /* ============================================================
     BOOKING FORM VALIDATION
     ============================================================ */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    const validate = (field) => {
      const group = field.closest('.form-group');
      if (!group) return true;
      const required = field.hasAttribute('required');
      let valid = true;

      if (required && !field.value.trim()) {
        valid = false;
      } else if (field.type === 'email' && field.value.trim()) {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
      } else if (field.type === 'tel' && field.value.trim()) {
        valid = /^[\d\s\-()+]{7,}$/.test(field.value);
      }

      group.classList.toggle('has-error', !valid);
      field.classList.toggle('error', !valid);
      return valid;
    };

    // Real-time validation
    bookingForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('blur', () => validate(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validate(field);
      });
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;

      bookingForm.querySelectorAll('[required]').forEach(field => {
        if (!validate(field)) allValid = false;
      });

      if (allValid) {
        const btn = bookingForm.querySelector('button[type="submit"]');
        btn.textContent = '✓ Appointment Requested!';
        btn.style.background = '#2d6a4f';
        btn.disabled = true;

        setTimeout(() => {
          btn.textContent = 'Confirm My Appointment →';
          btn.style.background = '';
          btn.disabled = false;
          bookingForm.reset();
        }, 3000);
      }
    });
  }

  /* ============================================================
     CONTACT FORM VALIDATION
     ============================================================ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;

      contactForm.querySelectorAll('[required]').forEach(field => {
        const group = field.closest('.form-group');
        if (!field.value.trim()) {
          group?.classList.add('has-error');
          field.classList.add('error');
          allValid = false;
        } else {
          group?.classList.remove('has-error');
          field.classList.remove('error');
        }
      });

      if (allValid) {
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.textContent = '✓ Message Sent!';
        btn.style.background = '#2d6a4f';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = 'Send Message →';
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }
    });
  }

  /* ============================================================
     SMOOTH SCROLL for anchor links
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

/* ============================================================
   CSS Keyframe for gallery filter
   ============================================================ */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
