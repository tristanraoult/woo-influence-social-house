/**
 * WOO - INFLUENCE & SOCIAL HOUSE
 * Core JavaScript File (GitHub Pages Ready)
 * Clean, premium, modern interaction logic.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- UTILS & CORE ---
  initHeaderScroll();
  initMobileMenu();
  initCustomCursor();
  initPageTransitions();
  initIntersectionObserver();
  initCountUpAnimation();
  initQuotesSlider();
  initMagneticButtons();
  initSplitTextHero();
  initBookingForm();
  initPortfolioFilters();
});

/**
 * 1. Fixed Header on Scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('.header-nav');
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check
}

/**
 * 2. Mobile / Fullscreen Menu Toggle
 */
function initMobileMenu() {
  const menuTrigger = document.querySelector('.menu-trigger');
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuLinks = document.querySelectorAll('.menu-link');

  if (!menuTrigger || !menuOverlay) return;

  const toggleMenu = () => {
    const isActive = menuTrigger.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = isActive ? 'hidden' : '';
  };

  menuTrigger.addEventListener('click', toggleMenu);

  // Close menu when clicking links
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuTrigger.classList.remove('active');
      menuOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/**
 * 3. Custom Cursor with delay and hover state
 */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow
  const tick = () => {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(tick);
  };
  tick();

  // Hover states
  const interactiveElements = document.querySelectorAll('a, button, select, input[type="submit"]');
  const projectCards = document.querySelectorAll('.project-card');
  
  interactiveElements.forEach(el => {
    // Skip project cards (handled separately) and non-functional links
    if (el.classList.contains('project-card')) return;
    if (el.getAttribute('href') === '#') return;
    
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
    });
  });

  projectCards.forEach(card => {
    // Skip non-clickable project cards
    if (card.getAttribute('href') === '#' || card.style.cursor === 'default') return;
    
    card.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered-card');
    });
    card.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered-card');
    });
  });
}

/**
 * 4. Page Transitions
 */
function initPageTransitions() {
  const transitionOverlay = document.querySelector('.transition-overlay');
  const internalLinks = document.querySelectorAll('a[href^="./"], a[href^="index.html"], a[href^="projets.html"], a[href^="services.html"], a[href^="agence.html"], a[href^="contact.html"], a[href^="projet-"]');

  if (!transitionOverlay) return;

  // Run transition on page load
  window.addEventListener('pageshow', (event) => {
    // If navigated via back/forward, make sure overlay is hidden
    transitionOverlay.style.transform = 'scaleX(0)';
    transitionOverlay.style.transformOrigin = 'right';
  });

  internalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetUrl = link.getAttribute('href');
      
      // Skip if opening in new tab or if it's an anchor
      if (link.getAttribute('target') === '_blank' || targetUrl.startsWith('#')) {
        return;
      }
      
      e.preventDefault();
      
      // Animate transition overlay
      transitionOverlay.style.transformOrigin = 'left';
      transitionOverlay.style.transform = 'scaleX(1)';
      
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 500); // Must match transition speed in CSS
    });
  });
}

/**
 * 5. Scroll Reveal Intersection Observer
 */
function initIntersectionObserver() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once visible
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/**
 * 6. Stats Count Up Animation
 */
function initCountUpAnimation() {
  const statsNumbers = document.querySelectorAll('.stat-number, .agency-stat-num');
  if (!statsNumbers.length) return;

  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    let count = 0;
    const duration = 1500; // 1.5 seconds
    const increment = target / (duration / 16); // ~60fps
    
    const update = () => {
      count += increment;
      if (count < target) {
        el.innerText = Math.floor(count) + suffix;
        requestAnimationFrame(update);
      } else {
        el.innerText = target + suffix;
      }
    };
    update();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statsNumbers.forEach(num => observer.observe(num));
}

/**
 * 7. Testimonial / Quotes Slider
 */
function initQuotesSlider() {
  const slides = document.querySelectorAll('.quote-slide');
  const prevBtn = document.querySelector('.quote-prev');
  const nextBtn = document.querySelector('.quote-next');
  
  if (!slides.length || !prevBtn || !nextBtn) return;
  
  let currentSlide = 0;
  
  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  };
  
  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  
  // Auto play every 6 seconds
  let slideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 6000);
  
  // Reset interval on manual click
  const resetInterval = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000);
  };
  
  prevBtn.addEventListener('click', resetInterval);
  nextBtn.addEventListener('click', resetInterval);
}

/**
 * 8. Magnetic Buttons Effect
 */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.btn-primary, .btn-outline, .menu-trigger');
  
  if (window.innerWidth < 1024) return; // Only apply on desktop
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const bound = btn.getBoundingClientRect();
      const x = e.clientX - bound.left - bound.width / 2;
      const y = e.clientY - bound.top - bound.height / 2;
      
      // Pull element towards mouse
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      
      // If there's an inner text or element, pull it slightly less for 3D depth
      const inner = btn.querySelector('span, .menu-text, .hamburger');
      if (inner) {
        inner.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      }
    });
    
    btn.addEventListener('mouseleave', () => {
      // Reset position
      btn.style.transform = '';
      const inner = btn.querySelector('span, .menu-text, .hamburger');
      if (inner) {
        inner.style.transform = '';
      }
    });
  });
}

/**
 * 9. Split Text Hero animation
 */
function initSplitTextHero() {
  const splitTextHeaders = document.querySelectorAll('.hero-title-split');
  if (!splitTextHeaders.length) return;
  
  splitTextHeaders.forEach(header => {
    const text = header.innerText.trim();
    const words = text.split(/\s+/);
    
    header.innerHTML = '';
    
    words.forEach((word, index) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.overflow = 'hidden';
      wordSpan.style.verticalAlign = 'top';
      
      const innerSpan = document.createElement('span');
      innerSpan.innerText = word + ' ';
      innerSpan.style.display = 'inline-block';
      innerSpan.style.transform = 'translateY(100%)';
      innerSpan.style.opacity = '0';
      innerSpan.style.transition = `transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease`;
      innerSpan.style.transitionDelay = `${index * 0.08}s`;
      
      wordSpan.appendChild(innerSpan);
      header.appendChild(wordSpan);
      
      // Force transition reflow then animate
      setTimeout(() => {
        innerSpan.style.transform = 'translateY(0)';
        innerSpan.style.opacity = '1';
      }, 100);
    });
  });
}

/**
 * 10. Booking / Appointment Form Handler
 */
function initBookingForm() {
  const form = document.getElementById('rdv-booking-form');
  const successMessage = document.getElementById('booking-success-message');
  
  if (!form || !successMessage) return;

  // Custom checkbox group validation for slots (at least one is required)
  const checkboxes = form.querySelectorAll('input[name="slots"]');
  if (checkboxes.length > 0) {
    const firstCheckbox = checkboxes[0];
    const validateCheckboxes = () => {
      const isChecked = Array.from(checkboxes).some(cb => cb.checked);
      if (!isChecked) {
        firstCheckbox.setCustomValidity('Veuillez sélectionner au moins un créneau.');
      } else {
        firstCheckbox.setCustomValidity('');
      }
    };
    
    // Initial validity state
    validateCheckboxes();
    
    checkboxes.forEach(cb => {
      cb.addEventListener('change', validateCheckboxes);
    });
  }
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Disable submit button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Envoi en cours...';
    
    // Simulate API call
    setTimeout(() => {
      // Hide form
      form.style.display = 'none';
      
      // Show success container with animation
      successMessage.style.display = 'block';
      
      // Auto scroll to success message
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Reset form
      form.reset();
    }, 1500);
  });
}

/**
 * 11. Portfolio Category Filtering
 */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.portfolio-grid .project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to current button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          if (card.classList.contains(`filter-${filterValue}`)) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        }
      });
    });
  });
}
