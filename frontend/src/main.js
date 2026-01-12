// Import styles
import './css/tokens.css';
import './css/base.css';
import './css/components.css';
import './css/icons.css';
import './css/carousel.css';
import './css/animations.css';

// Import icons
import { icons } from './icons.js';

// Import utilities
import { initAllAnimations } from './utils/animations.js';
import { Carousel } from './components/carousel.js';

// Inject icons into the page
function injectIcons() {
  // Replace all icon placeholders with actual SVG icons
  document.querySelectorAll('[class^="icon-"]').forEach(el => {
    const iconName = el.className.split('icon-')[1].split(' ')[0];
    if (icons[iconName]) {
      el.innerHTML = icons[iconName];
      el.style.display = 'inline-flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
    }
  });
}

// Mock Data
const mockProducts = [
  {
    id: 1,
    title: "Modern Walnut & Steel TV Stand",
    category: "Wood + Metal Furniture",
    price: 2500000,
    availability: "Available Now",
    image: "/assets/images/products/product-1.jpg",
    slug: "modern-walnut-steel-tv-stand"
  },
  {
    id: 2,
    title: "Executive Mahogany Desk",
    category: "Office Furniture",
    price: 3800000,
    availability: "Made to Order",
    image: "/assets/images/products/product-2.jpg",
    slug: "executive-mahogany-desk"
  },
  {
    id: 3,
    title: "Contemporary Dining Set",
    category: "Home Furniture",
    price: 4500000,
    availability: "Available Now",
    image: "/assets/images/products/product-3.jpg",
    slug: "contemporary-dining-set"
  },
  {
    id: 4,
    title: "Custom Kitchen Cabinets",
    category: "Kitchen",
    priceMode: "quote",
    availability: "Made to Order",
    image: "/assets/images/products/product-4.jpg",
    slug: "custom-kitchen-cabinets"
  }
];

const mockProjects = [
  {
    id: 1,
    title: "Modern Office Fit-out - Kampala",
    clientType: "Commercial",
    image: "/assets/images/projects/project-01.jpg",
    description: "Complete office renovation with custom furniture."
  },
  {
    id: 2,
    title: "Luxury Home Interior - Kololo",
    clientType: "Residential",
    image: "/assets/images/projects/project-02.jpg",
    description: "Full home furnishing with custom pieces."
  },
  {
    id: 3,
    title: "Restaurant Design - Nakasero",
    clientType: "Commercial",
    image: "/assets/images/projects/project-03.jpg",
    description: "Custom furniture and complete fit-out."
  }
];

// Format currency
function formatPrice(price) {
  return `UGX ${price.toLocaleString()}`;
}

// Render product card
function renderProductCard(product) {
  const priceHTML = product.priceMode === 'quote' 
    ? '<span class="product-card-price">Request Quote</span>'
    : `<span class="product-card-price">${formatPrice(product.price)}</span>`;
  
  const badgeClass = product.availability === 'Available Now' ? 'available' : '';
  
  return `
    <div class="card product-card">
      <span class="product-card-badge ${badgeClass}">${product.availability}</span>
      <img src="${product.image}" alt="${product.title}" class="card-image">
      <div class="card-content">
        <div class="product-card-category">${product.category}</div>
        <h3 class="card-title">${product.title}</h3>
        ${priceHTML}
        <a href="/product.html?id=${product.id}" class="btn btn-outline" style="width: 100%;">View Details</a>
      </div>
    </div>
  `;
}

// Render project card
function renderProjectCard(project) {
  return `
    <div class="card">
      <img src="${project.image}" alt="${project.title}" class="card-image">
      <div class="card-content">
        <span class="badge badge-primary">${project.clientType}</span>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-text">${project.description}</p>
        <a href="/project.html?id=${project.id}" class="btn btn-outline">View Project</a>
      </div>
    </div>
  `;
}

// Load featured products
function loadFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (container) {
    const featured = mockProducts.slice(0, 4);
    container.innerHTML = featured.map(renderProductCard).join('');
  }
}

// Load recent projects
function loadRecentProjects() {
  const container = document.getElementById('recentProjects');
  if (container) {
    container.innerHTML = mockProjects.map(renderProjectCard).join('');
  }
}

// Mobile menu functionality
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('active');
    });
  }
  
  if (closeMenuBtn && mobileMenu) {
    closeMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  }
  
  // Close menu when clicking on a link
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });
}

// Initialize carousels
function initCarousels() {
  // Featured Products Carousel
  const featuredProductsContainer = document.getElementById('featuredProducts');
  if (featuredProductsContainer && featuredProductsContainer.children.length > 0) {
    new Carousel(featuredProductsContainer, {
      autoPlay: true,
      autoPlayInterval: 5000,
      showDots: true,
      showArrows: true,
      slidesToShow: 4,
      slidesToScroll: 1,
      gap: 20,
      loop: true
    });
  }

  // Testimonials Carousel (if exists)
  const testimonialsContainer = document.querySelector('.testimonials-carousel');
  if (testimonialsContainer && testimonialsContainer.children.length > 0) {
    new Carousel(testimonialsContainer, {
      autoPlay: true,
      autoPlayInterval: 6000,
      showDots: true,
      showArrows: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      loop: true
    });
  }

  // Projects Carousel (if exists)
  const projectsContainer = document.querySelector('.projects-carousel');
  if (projectsContainer && projectsContainer.children.length > 0) {
    new Carousel(projectsContainer, {
      autoPlay: false,
      showDots: true,
      showArrows: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      gap: 24,
      loop: false
    });
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  loadFeaturedProducts();
  loadRecentProjects();
  initMobileMenu();
  
  // Initialize animations after content is loaded
  setTimeout(() => {
    initAllAnimations();
    initCarousels();
  }, 100);
});

// Export for use in other pages
export { mockProducts, mockProjects, formatPrice, renderProductCard, renderProjectCard };
