// GOLDEN NEVA INC - Main JavaScript File

document.addEventListener('DOMContentLoaded', function () {
  // Initialize Lucide icons
  lucide.createIcons();

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled', 'shadow-lg');
      } else {
        navbar.classList.remove('nav-scrolled', 'shadow-lg');
      }
    });
  }

  // Modal functions
  window.openModal = function (service) {
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById(`modal-${service}`);

    // Hide all modals first
    document.querySelectorAll('.modal-content').forEach((m) => m.classList.add('hidden'));

    // Show selected modal
    if (modal && overlay) {
      modal.classList.remove('hidden');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Re-initialize icons for modal content
      lucide.createIcons();
    }
  };

  window.closeModal = function (event) {
    if (event && event.target !== event.currentTarget && event.type === 'click') {
      return; // Only close if clicking the overlay background, not the content
    }

    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';

      setTimeout(() => {
        document.querySelectorAll('.modal-content').forEach((m) => m.classList.add('hidden'));
      }, 300);
    }
  };

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeModal();
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80; // Account for fixed navbar
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with hover-lift class
  document.querySelectorAll('.hover-lift').forEach((el) => {
    observer.observe(el);
  });

  // Active navigation highlighting based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('text-gold-400');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-gold-400');
      }
    });
  });
});
