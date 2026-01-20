import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/icons.css';
import '../css/animations.css';
import { injectIcons } from '../icons.js';
import { initScrollAnimations, initParallax, initSmoothScroll } from '../utils/animations.js';

// Get base URL for assets
const BASE_URL = import.meta.env.BASE_URL || '/';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  updateServiceImages();
  initScrollAnimations();
  initParallax();
  initSmoothScroll();
  initializeSmoothScroll();
  initializeMobileMenu();
});

// Update service images with correct BASE_URL
function updateServiceImages() {
  // Interior Design images
  const interiorImages = document.querySelectorAll('#interior-design img');
  const interiorPaths = [
    `${BASE_URL}assets/images/services/services-interior-01.jpg`,
    `${BASE_URL}assets/images/services/services-interior-02.jpg`,
    `${BASE_URL}assets/images/services/services-interior-03.jpg`,
    `${BASE_URL}assets/images/services/services-interior-04.jpg`
  ];
  interiorImages.forEach((img, index) => {
    if (interiorPaths[index]) {
      img.src = interiorPaths[index];
    }
  });
  
  // Woodworks images
  const woodworkImages = document.querySelectorAll('#woodworks img');
  const woodworkPaths = [
    `${BASE_URL}assets/images/services/service-woodwork-01.jpg`,
    `${BASE_URL}assets/images/services/service-woodwork-02.jpg`,
    `${BASE_URL}assets/images/services/service-woodwork-03.jpg`,
    `${BASE_URL}assets/images/services/service-woodwork-04.jpg`
  ];
  woodworkImages.forEach((img, index) => {
    if (woodworkPaths[index]) {
      img.src = woodworkPaths[index];
    }
  });
  
  // Metal Fabrication images
  const metalImages = document.querySelectorAll('#metal-fabrication img');
  const metalPaths = [
    `${BASE_URL}assets/images/services/service-metal-01.jpg`,
    `${BASE_URL}assets/images/services/service-metal-02.jpg`,
    `${BASE_URL}assets/images/services/service-metal-03.jpg`,
    `${BASE_URL}assets/images/services/service-metal-04.jpg`
  ];
  metalImages.forEach((img, index) => {
    if (metalPaths[index]) {
      img.src = metalPaths[index];
    }
  });
  
  // Fit-outs images
  const fitoutImages = document.querySelectorAll('#fit-outs img');
  const fitoutPaths = [
    `${BASE_URL}assets/images/services/service-fitout-01.jpg`,
    `${BASE_URL}assets/images/services/service-fitout-02.jpg`,
    `${BASE_URL}assets/images/services/service-fitout-03.jpg`,
    `${BASE_URL}assets/images/services/service-fitout-04.jpg`
  ];
  fitoutImages.forEach((img, index) => {
    if (fitoutPaths[index]) {
      img.src = fitoutPaths[index];
    }
  });
}

// Additional smooth scroll for service cards (supplements the utility function)
function initializeSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerOffset = 100;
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

// Mobile menu functionality
function initializeMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeMenuBtn && mobileMenu) {
    closeMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Close menu when clicking outside
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
}
