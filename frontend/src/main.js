 // Import CSS
import './css/tokens.css';
import './css/base.css';
import './css/components.css';
import './css/icons.css';
import './css/animations.css';

// Import utilities
import { initScrollAnimations, initParallax, initProductCardEffects, initSmoothScroll, initRippleEffect } from './utils/animations.js';
import { injectIcons } from './icons.js';

// Base URL for assets
const BASE_URL = import.meta.env.BASE_URL || '/';

// Featured products data
const featuredProducts = [
  {
    id: 1,
    name: 'Executive Office Desk',
    category: 'Office Furniture',
    price: 'UGX 2,500,000',
    image: `${BASE_URL}assets/images/products/product-1.jpg`
  },
  {
    id: 2,
    name: 'Modern Dining Table',
    category: 'Home Furniture',
    price: 'UGX 1,800,000',
    image: `${BASE_URL}assets/images/products/product-2.jpg`
  },
  {
    id: 3,
    name: 'Custom Kitchen Cabinet',
    category: 'Kitchen',
    price: 'UGX 3,200,000',
    image: `${BASE_URL}assets/images/products/product-3.jpg`
  },
  {
    id: 4,
    name: 'Metal Gate Design',
    category: 'Metal Works',
    price: 'UGX 4,500,000',
    image: `${BASE_URL}assets/images/products/product-4.jpg`
  }
];

// Recent projects data
const recentProjects = [
  {
    id: 1,
    title: 'Corporate Office Fit-out',
    category: 'Commercial',
    location: 'Kampala',
    image: `${BASE_URL}assets/images/projects/project-01.jpg`
  },
  {
    id: 2,
    title: 'Luxury Home Interior',
    category: 'Residential',
    location: 'Kololo',
    image: `${BASE_URL}assets/images/projects/project-02.jpg`
  },
  {
    id: 3,
    title: 'Hotel Lobby Design',
    category: 'Hospitality',
    location: 'Entebbe',
    image: `${BASE_URL}assets/images/projects/project-03.jpg`
  }
];

// Initialize mobile menu
function initMobileMenu() {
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
  
  // Close menu when clicking on a link
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

// Render featured products
function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  
  container.innerHTML = featuredProducts.map(product => `
    <div class="card hover-lift product-card">
      <div class="card-image-container">
        <img src="${product.image}" alt="${product.name}" class="card-image" loading="lazy">
        <div class="card-overlay">
          <a href="./product-detail.html?id=${product.id}" class="btn btn-primary btn-sm">View Details</a>
        </div>
      </div>
      <div class="card-content">
        <span class="card-category">${product.category}</span>
        <h3 class="card-title">${product.name}</h3>
        <p class="card-price">${product.price}</p>
      </div>
    </div>
  `).join('');
}

// Render recent projects
function renderRecentProjects() {
  const container = document.getElementById('recentProjects');
  if (!container) return;
  
  container.innerHTML = recentProjects.map(project => `
    <div class="card hover-lift project-card">
      <div class="card-image-container">
        <img src="${project.image}" alt="${project.title}" class="card-image" loading="lazy">
        <div class="card-overlay">
          <a href="./projects.html" class="btn btn-primary btn-sm">View Project</a>
        </div>
      </div>
      <div class="card-content">
        <span class="card-category">${project.category}</span>
        <h3 class="card-title">${project.title}</h3>
        <p class="text-secondary"><span class="icon-location"></span> ${project.location}</p>
      </div>
    </div>
  `).join('');
}

// Initialize hero video
function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  if (video) {
    video.play().catch(() => {
      // Video autoplay failed, use fallback
      console.log('Video autoplay not supported');
    });
  }
}

// Header scroll effect
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
    
    lastScroll = currentScroll;
  });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize icons
  injectIcons();
  
  // Initialize mobile menu
  initMobileMenu();
  
  // Initialize header scroll effect
  initHeaderScroll();
  
  // Initialize hero video
  initHeroVideo();
  
  // Render dynamic content
  renderFeaturedProducts();
  renderRecentProjects();
  
  // Initialize animations
  initScrollAnimations();
  initParallax();
  initProductCardEffects();
  initSmoothScroll();
  initRippleEffect();
  
  console.log('NWS Holdings website initialized');
});
