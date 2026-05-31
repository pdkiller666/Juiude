'use strict';

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  initScrollTop();
  initScrollAnimation();
  initLightbox();
  initReviewsCarousel();
  initContactForm();
  initSmoothScroll();
});

// ===== BURGER MENU =====
function initBurgerMenu() {
  const burger = document.getElementById('burger-btn');
  const nav = document.getElementById('main-nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  nav.querySelectorAll('.header__nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
}

// ===== SCROLL TOP =====
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== SCROLL ANIMATION (Intersection Observer) =====
function initScrollAnimation() {
  const elements = document.querySelectorAll('.scroll-animate');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}

// ===== LIGHTBOX =====
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lightbox || !lightboxImg || !closeBtn) return;

  const portfolioItems = document.querySelectorAll('.portfolio__item');

  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
      }
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

// ===== REVIEWS CAROUSEL =====
function initReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.querySelectorAll('.reviews__card');
  if (cards.length === 0) return;

  let currentIndex = 0;
  const totalCards = cards.length;
  let autoScrollInterval;

  function updateCarousel() {
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateCarousel();
  }

  function startAutoScroll() {
    stopAutoScroll();
    autoScrollInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoScroll() {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
      autoScrollInterval = null;
    }
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoScroll();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoScroll();
  });

  // Pause on hover
  const carousel = document.getElementById('reviews-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAutoScroll);
    carousel.addEventListener('mouseleave', startAutoScroll);
    carousel.addEventListener('focusin', stopAutoScroll);
    carousel.addEventListener('focusout', startAutoScroll);
  }

  startAutoScroll();
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const messageInput = document.getElementById('form-message');
  const nameError = document.getElementById('form-name-error');
  const phoneError = document.getElementById('form-phone-error');
  const messageError = document.getElementById('form-message-error');
  const statusEl = document.getElementById('form-status');

  function validateName(value) {
    return value.trim().length >= 2 ? '' : 'Имя должно содержать минимум 2 символа';
  }

  function validatePhone(value) {
    const cleaned = value.replace(/[\s\-()]/g, '');
    const digits = cleaned.replace(/\D/g, '');
    if (digits.length >= 10 && digits.length <= 15) return '';
    return 'Введите корректный номер телефона (10-15 цифр)';
  }

  function validateMessage(value) {
    return value.trim().length >= 10 ? '' : 'Сообщение должно содержать минимум 10 символов';
  }

  function setError(el, message) {
    el.textContent = message;
  }

  function clearErrors() {
    setError(nameError, '');
    setError(phoneError, '');
    setError(messageError, '');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    statusEl.textContent = '';

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;

    const nameErr = validateName(name);
    if (nameErr) {
      setError(nameError, nameErr);
      isValid = false;
    }

    const phoneErr = validatePhone(phone);
    if (phoneErr) {
      setError(phoneError, phoneErr);
      isValid = false;
    }

    const messageErr = validateMessage(message);
    if (messageErr) {
      setError(messageError, messageErr);
      isValid = false;
    }

    if (!isValid) return;

    statusEl.textContent = 'Отправка...';

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      statusEl.textContent = 'Спасибо! Ваше сообщение отправлено.';
      form.reset();
    } catch (err) {
      statusEl.textContent = 'Произошла ошибка. Попробуйте позже.';
    }
  });

  // Real-time validation on blur
  nameInput.addEventListener('blur', () => {
    setError(nameError, validateName(nameInput.value));
  });
  phoneInput.addEventListener('blur', () => {
    setError(phoneError, validatePhone(phoneInput.value));
  });
  messageInput.addEventListener('blur', () => {
    setError(messageError, validateMessage(messageInput.value));
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}