// Import styles
import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/icons.css';
import '../css/animations.css';

// Import icons
import { icons } from '../icons.js';

// Import animation utilities
import { initScrollAnimations, initSmoothScroll } from '../utils/animations.js';

// Inject icons into the page
function injectIcons() {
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

// Extended mock products data
const allProducts = [
  {
    id: 1,
    title: "Modern Walnut & Steel TV Stand",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 2500000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80",
    slug: "modern-walnut-steel-tv-stand",
    description: "Contemporary TV stand combining rich walnut wood with industrial steel frame."
  },
  {
    id: 2,
    title: "Executive Mahogany Desk",
    category: "Office Furniture",
    categorySlug: "office",
    price: 3800000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    slug: "executive-mahogany-desk",
    description: "Luxurious executive desk crafted from premium mahogany wood."
  },
  {
    id: 3,
    title: "Contemporary Dining Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 4500000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    slug: "contemporary-dining-set",
    description: "Modern dining table with 6 chairs, perfect for family gatherings."
  },
  {
    id: 4,
    title: "Custom Kitchen Cabinets",
    category: "Kitchen",
    categorySlug: "kitchen",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    slug: "custom-kitchen-cabinets",
    description: "Bespoke kitchen cabinetry designed to maximize your space."
  },
  {
    id: 5,
    title: "Industrial Steel Bookshelf",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 1800000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
    slug: "industrial-steel-bookshelf",
    description: "Sturdy bookshelf with steel frame and wooden shelves."
  },
  {
    id: 6,
    title: "Ergonomic Office Chair",
    category: "Office Furniture",
    categorySlug: "office",
    price: 850000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    slug: "ergonomic-office-chair",
    description: "Premium ergonomic chair for maximum comfort during work."
  },
  {
    id: 7,
    title: "Luxury Leather Sofa Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 6500000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    slug: "luxury-leather-sofa-set",
    description: "Premium leather sofa set with 3-seater and 2 armchairs."
  },
  {
    id: 8,
    title: "Custom Metal Staircase",
    category: "Metal Works",
    categorySlug: "metal",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    slug: "custom-metal-staircase",
    description: "Elegant metal staircase with modern design and safety features."
  },
  {
    id: 9,
    title: "Conference Table - 12 Seater",
    category: "Office Furniture",
    categorySlug: "office",
    price: 5200000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    slug: "conference-table-12-seater",
    description: "Large conference table perfect for boardroom meetings."
  },
  {
    id: 10,
    title: "Modern Bedroom Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 5800000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    slug: "modern-bedroom-set",
    description: "Complete bedroom set including bed, wardrobes, and nightstands."
  },
  {
    id: 11,
    title: "Kitchen Island with Storage",
    category: "Kitchen",
    categorySlug: "kitchen",
    price: 3200000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80",
    slug: "kitchen-island-storage",
    description: "Functional kitchen island with ample storage and workspace."
  },
  {
    id: 12,
    title: "Metal & Glass Coffee Table",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 950000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=800&q=80",
    slug: "metal-glass-coffee-table",
    description: "Elegant coffee table with tempered glass top and metal base."
  },
  {
    id: 13,
    title: "Reception Desk",
    category: "Office Furniture",
    categorySlug: "office",
    price: 2800000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    slug: "reception-desk",
    description: "Professional reception desk with modern design."
  },
  {
    id: 14,
    title: "Outdoor Patio Furniture Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 3500000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80",
    slug: "outdoor-patio-set",
    description: "Weather-resistant patio furniture for outdoor living."
  },
  {
    id: 15,
    title: "Custom Metal Gates",
    category: "Metal Works",
    categorySlug: "metal",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    slug: "custom-metal-gates",
    description: "Secure and decorative metal gates for homes and businesses."
  },
  {
    id: 16,
    title: "Modular Kitchen Pantry",
    category: "Kitchen",
    categorySlug: "kitchen",
    price: 4200000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
    slug: "modular-kitchen-pantry",
    description: "Organized pantry system with pull-out shelves and drawers."
  },
  {
    id: 17,
    title: "Executive Leather Chair",
    category: "Office Furniture",
    categorySlug: "office",
    price: 1200000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80",
    slug: "executive-leather-chair",
    description: "High-back executive chair with genuine leather upholstery."
  },
  {
    id: 18,
    title: "Industrial Dining Table",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 2900000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    slug: "industrial-dining-table",
    description: "Rustic dining table with reclaimed wood and metal legs."
  },
  {
    id: 19,
    title: "Metal Railings & Balustrades",
    category: "Metal Works",
    categorySlug: "metal",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    slug: "metal-railings-balustrades",
    description: "Custom metal railings for stairs, balconies, and terraces."
  },
  {
    id: 20,
    title: "L-Shaped Sectional Sofa",
    category: "Home Furniture",
    categorySlug: "home",
    price: 4800000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
    slug: "l-shaped-sectional-sofa",
    description: "Spacious L-shaped sofa perfect for large living rooms."
  }
];

// State
let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 12;

// Format currency
function formatPrice(price) {
  return `UGX ${price.toLocaleString()}`;
}

// Render product card
function renderProductCard(product, index) {
  const priceHTML = product.priceMode === 'quote' 
    ? '<span class="product-card-price">Request Quote</span>'
    : `<span class="product-card-price">${formatPrice(product.price)}</span>`;
  
  const badgeClass = product.availability === 'Available Now' ? 'available' : '';
  
  return `
    <div class="card product-card scroll-animate" style="animation-delay: ${index * 0.1}s;">
      <span class="product-card-badge ${badgeClass}">${product.availability}</span>
      <img src="${product.image}" alt="${product.title}" class="card-image">
      <div class="card-content">
        <div class="product-card-category">${product.category}</div>
        <h3 class="card-title">${product.title}</h3>
        <p class="card-text">${product.description}</p>
        ${priceHTML}
        <a href="/product-detail.html?id=${product.id}" class="btn btn-outline" style="width: 100%;">View Details</a>
      </div>
    </div>
  `;
}

// Render products
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);
  
  if (productsToShow.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 0;">
        <h3>No products found</h3>
        <p style="color: var(--color-text-muted); margin-top: 8px;">Try adjusting your filters</p>
      </div>
    `;
  } else {
    grid.innerHTML = productsToShow.map((product, index) => renderProductCard(product, index)).join('');
    
    // Re-initialize scroll animations for newly added products
    setTimeout(() => {
      initScrollAnimations();
    }, 100);
  }
  
  updateProductsCount();
  renderPagination();
}

// Update products count
function updateProductsCount() {
  const countEl = document.getElementById('productsCount');
  const startIndex = (currentPage - 1) * productsPerPage + 1;
  const endIndex = Math.min(currentPage * productsPerPage, filteredProducts.length);
  countEl.textContent = `Showing ${startIndex}-${endIndex} of ${filteredProducts.length} products`;
}

// Render pagination
function renderPagination() {
  const paginationEl = document.getElementById('pagination');
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  
  if (totalPages <= 1) {
    paginationEl.innerHTML = '';
    return;
  }
  
  let html = '';
  
  // Previous button
  html += `
    <button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
      Previous
    </button>
  `;
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `
        <button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">
          ${i}
        </button>
      `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += '<span class="pagination-ellipsis">...</span>';
    }
  }
  
  // Next button
  html += `
    <button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
      Next
    </button>
  `;
  
  paginationEl.innerHTML = html;
  
  // Add event listeners
  paginationEl.querySelectorAll('.pagination-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.dataset.page);
      if (page && page !== currentPage) {
        currentPage = page;
        renderProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

// Apply filters
function applyFilters() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const categoryCheckboxes = document.querySelectorAll('#categoryFilters input[type="checkbox"]:checked');
  const availabilityCheckboxes = document.querySelectorAll('.filter-group:nth-child(4) input[type="checkbox"]:checked');
  const priceRange = document.getElementById('priceFilter').value;
  
  // Get selected categories
  const selectedCategories = Array.from(categoryCheckboxes).map(cb => cb.value);
  const allCategoriesSelected = selectedCategories.includes('all') || selectedCategories.length === 0;
  
  // Get selected availability
  const selectedAvailability = Array.from(availabilityCheckboxes).map(cb => cb.value);
  
  // Filter products
  filteredProducts = allProducts.filter(product => {
    // Search filter
    const matchesSearch = !searchTerm || 
      product.title.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    
    // Category filter
    const matchesCategory = allCategoriesSelected || selectedCategories.includes(product.categorySlug);
    
    // Availability filter
    const matchesAvailability = selectedAvailability.length === 0 ||
      (selectedAvailability.includes('available') && product.availability === 'Available Now') ||
      (selectedAvailability.includes('made-to-order') && product.availability === 'Made to Order');
    
    // Price filter
    let matchesPrice = true;
    if (priceRange !== 'all' && product.price) {
      if (priceRange === '0-2000000') {
        matchesPrice = product.price < 2000000;
      } else if (priceRange === '2000000-5000000') {
        matchesPrice = product.price >= 2000000 && product.price < 5000000;
      } else if (priceRange === '5000000-10000000') {
        matchesPrice = product.price >= 5000000 && product.price < 10000000;
      } else if (priceRange === '10000000+') {
        matchesPrice = product.price >= 10000000;
      }
    }
    
    return matchesSearch && matchesCategory && matchesAvailability && matchesPrice;
  });
  
  currentPage = 1;
  renderProducts();
}

// Sort products
function sortProducts(sortBy) {
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => {
        const priceA = a.price || 999999999;
        const priceB = b.price || 999999999;
        return priceA - priceB;
      });
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => {
        const priceA = a.price || 0;
        const priceB = b.price || 0;
        return priceB - priceA;
      });
      break;
    case 'name':
      filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'newest':
    default:
      filteredProducts.sort((a, b) => b.id - a.id);
      break;
  }
  
  renderProducts();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Inject icons
  injectIcons();
  
  // Initialize animations
  initScrollAnimations();
  initSmoothScroll();
  
  // Initial render
  renderProducts();
  
  // Search input
  const searchInput = document.getElementById('searchInput');
  let searchTimeout;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(applyFilters, 300);
  });
  
  // Category filters
  const categoryCheckboxes = document.querySelectorAll('#categoryFilters input[type="checkbox"]');
  categoryCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
      if (e.target.value === 'all') {
        categoryCheckboxes.forEach(cb => {
          if (cb.value !== 'all') cb.checked = false;
        });
      } else {
        const allCheckbox = document.querySelector('#categoryFilters input[value="all"]');
        if (allCheckbox) allCheckbox.checked = false;
      }
      applyFilters();
    });
  });
  
  // Availability filters
  const availabilityCheckboxes = document.querySelectorAll('.filter-group:nth-child(4) input[type="checkbox"]');
  availabilityCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
  });
  
  // Price filter
  document.getElementById('priceFilter').addEventListener('change', applyFilters);
  
  // Sort
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortProducts(e.target.value);
  });
  
  // Reset filters
  document.getElementById('resetFilters').addEventListener('click', () => {
    searchInput.value = '';
    categoryCheckboxes.forEach(cb => {
      cb.checked = cb.value === 'all';
    });
    availabilityCheckboxes.forEach(cb => cb.checked = false);
    document.getElementById('priceFilter').value = 'all';
    document.getElementById('sortSelect').value = 'newest';
    applyFilters();
  });
  
  // Mobile menu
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
});
