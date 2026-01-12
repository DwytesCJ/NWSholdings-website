// Import styles
import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/animations.css';
import '../css/carousel.css';

// Import utilities
import { initScrollAnimations, initSmoothScroll } from '../utils/animations.js';
import { Carousel } from '../components/carousel.js';

// Mock products data (same as products.js)
const allProducts = [
  {
    id: 1,
    title: "Modern Walnut & Steel TV Stand",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 2500000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80"
    ],
    slug: "modern-walnut-steel-tv-stand",
    description: "Contemporary TV stand combining rich walnut wood with industrial steel frame. Perfect for modern living spaces.",
    longDescription: "This stunning TV stand seamlessly blends the warmth of natural walnut wood with the industrial appeal of powder-coated steel. The open shelving design provides ample storage for media components while maintaining a clean, minimalist aesthetic. Each piece is carefully crafted by our skilled artisans to ensure lasting quality and timeless style.",
    dimensions: {
      width: "180cm",
      depth: "45cm",
      height: "55cm"
    },
    materials: ["Solid Walnut Wood", "Powder-Coated Steel", "Tempered Glass Shelves"],
    finishes: ["Natural Walnut", "Matte Black Steel"],
    leadTime: "2-3 weeks",
    warranty: "2 years structural warranty",
    care: "Wipe with soft, damp cloth. Avoid harsh chemicals. Apply wood conditioner every 6 months."
  },
  {
    id: 2,
    title: "Executive Mahogany Desk",
    category: "Office Furniture",
    categorySlug: "office",
    price: 3800000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80"
    ],
    slug: "executive-mahogany-desk",
    description: "Luxurious executive desk crafted from premium mahogany wood.",
    longDescription: "Make a statement in your office with this magnificent executive desk. Crafted from premium mahogany, this desk features a spacious work surface, integrated cable management, and elegant brass hardware. The rich grain patterns and deep color of the mahogany create an atmosphere of sophistication and success.",
    dimensions: {
      width: "200cm",
      depth: "90cm",
      height: "75cm"
    },
    materials: ["Premium Mahogany Wood", "Brass Hardware", "Leather Inlay"],
    finishes: ["Rich Mahogany Stain", "Polished Brass"],
    leadTime: "4-6 weeks",
    warranty: "5 years structural warranty",
    care: "Dust regularly with soft cloth. Use quality wood polish monthly. Protect from direct sunlight."
  },
  {
    id: 3,
    title: "Contemporary Dining Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 4500000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800&q=80",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80"
    ],
    slug: "contemporary-dining-set",
    description: "Modern dining table with 6 chairs, perfect for family gatherings.",
    longDescription: "Gather your loved ones around this beautiful contemporary dining set. The set includes a solid wood table with elegant tapered legs and six upholstered chairs with ergonomic design. The neutral color palette ensures it complements any interior style while the quality construction guarantees years of memorable meals together.",
    dimensions: {
      width: "200cm",
      depth: "100cm",
      height: "75cm"
    },
    materials: ["Solid Oak Wood", "High-Density Foam", "Premium Fabric Upholstery"],
    finishes: ["Natural Oak", "Light Gray Fabric"],
    leadTime: "In stock - ships within 3 days",
    warranty: "3 years structural warranty",
    care: "Wipe table with damp cloth. Vacuum chairs regularly. Professional cleaning recommended annually."
  },
  {
    id: 4,
    title: "Custom Kitchen Cabinets",
    category: "Kitchen",
    categorySlug: "kitchen",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80"
    ],
    slug: "custom-kitchen-cabinets",
    description: "Bespoke kitchen cabinetry designed to maximize your space.",
    longDescription: "Transform your kitchen with our custom-designed cabinetry solutions. Each project is tailored to your specific space, storage needs, and aesthetic preferences. We use premium materials and hardware to ensure durability and smooth operation. Our design team will work with you to create the kitchen of your dreams.",
    dimensions: {
      width: "Custom",
      depth: "Custom",
      height: "Custom"
    },
    materials: ["Plywood Core", "Laminate or Wood Veneer", "Soft-Close Hinges", "Premium Handles"],
    finishes: ["Multiple options available - Matte, Gloss, Wood Grain"],
    leadTime: "6-8 weeks from design approval",
    warranty: "5 years on hardware, 2 years on finish",
    care: "Wipe with mild soap solution. Avoid abrasive cleaners. Check and tighten hardware periodically."
  },
  {
    id: 5,
    title: "Industrial Steel Bookshelf",
    category: "Wood + Metal Furniture",
    categorySlug: "wood-metal",
    price: 1800000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80"
    ],
    slug: "industrial-steel-bookshelf",
    description: "Sturdy bookshelf with steel frame and wooden shelves.",
    longDescription: "This industrial-style bookshelf combines functionality with striking design. The robust steel frame provides excellent stability while the solid wood shelves offer generous storage space for books, decorative items, and more. Perfect for home offices, living rooms, or commercial spaces.",
    dimensions: {
      width: "120cm",
      depth: "35cm",
      height: "200cm"
    },
    materials: ["Steel Frame", "Solid Pine Shelves"],
    finishes: ["Matte Black Steel", "Natural Pine"],
    leadTime: "In stock - ships within 3 days",
    warranty: "2 years structural warranty",
    care: "Dust regularly. Wipe steel with damp cloth. Apply wood oil to shelves every 6 months."
  }
];

// Add more products for related products section
const additionalProducts = [
  {
    id: 6,
    title: "Ergonomic Office Chair",
    category: "Office Furniture",
    categorySlug: "office",
    price: 850000,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    slug: "ergonomic-office-chair"
  },
  {
    id: 7,
    title: "Luxury Leather Sofa Set",
    category: "Home Furniture",
    categorySlug: "home",
    price: 6500000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    slug: "luxury-leather-sofa-set"
  },
  {
    id: 8,
    title: "Custom Metal Staircase",
    category: "Metal Works",
    categorySlug: "metal",
    priceMode: "quote",
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    slug: "custom-metal-staircase"
  },
  {
    id: 9,
    title: "Conference Table - 12 Seater",
    category: "Office Furniture",
    categorySlug: "office",
    price: 5200000,
    availability: "Made to Order",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    slug: "conference-table-12-seater"
  }
];

// Format currency
function formatPrice(price) {
  return `UGX ${price.toLocaleString()}`;
}

// Get product ID from URL
function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id')) || 1;
}

// Render product detail
function renderProductDetail(product) {
  const productDetailEl = document.getElementById('productDetail');
  const breadcrumbEl = document.getElementById('breadcrumbProduct');
  
  // Update breadcrumb
  breadcrumbEl.textContent = product.title;
  
  // Update page title
  document.title = `${product.title} - NWS Holdings Uganda`;
  
  // Price HTML
  const priceHTML = product.priceMode === 'quote' 
    ? `
      <div class="product-price-section">
        <p class="product-price-label">Pricing</p>
        <p class="product-price-quote">Request Quote</p>
        <p class="product-price-note">Custom pricing based on your specifications</p>
      </div>
    `
    : `
      <div class="product-price-section">
        <p class="product-price-label">Price</p>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p class="product-price-note">Price may vary based on customization</p>
      </div>
    `;
  
  // Availability badge
  const badgeClass = product.availability === 'Available Now' ? 'available' : '';
  
  // Render product detail with carousel
  productDetailEl.innerHTML = `
    <div class="product-detail-grid">
      <!-- Gallery with Carousel -->
      <div class="product-gallery scroll-animate">
        <div class="product-gallery-carousel">
          <div class="carousel" id="productGalleryCarousel">
            <div class="carousel-track">
              ${product.images.map((img, index) => `
                <div class="carousel-slide">
                  <img src="${img}" alt="${product.title} view ${index + 1}" class="product-gallery-image">
                  ${index === 0 ? `<span class="product-badge ${badgeClass}">${product.availability}</span>` : ''}
                </div>
              `).join('')}
            </div>
            <button class="carousel-btn carousel-btn-prev" aria-label="Previous image">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button class="carousel-btn carousel-btn-next" aria-label="Next image">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
            <div class="carousel-dots"></div>
          </div>
        </div>
        <div class="product-gallery-thumbs">
          ${product.images.map((img, index) => `
            <img src="${img}" alt="${product.title} view ${index + 1}" 
                 class="product-thumb ${index === 0 ? 'active' : ''}" 
                 data-index="${index}">
          `).join('')}
        </div>
      </div>
      
      <!-- Info -->
      <div class="product-info scroll-animate slide-in-right">
        <div class="product-category">${product.category}</div>
        <h1 class="product-title">${product.title}</h1>
        <p class="product-description">${product.longDescription}</p>
        
        ${priceHTML}
        
        <!-- Specifications -->
        <div class="product-specs">
          <h3 class="product-specs-title">Specifications</h3>
          
          <div class="product-spec-item">
            <span class="product-spec-label">Dimensions</span>
            <span class="product-spec-value">
              W: ${product.dimensions.width} × 
              D: ${product.dimensions.depth} × 
              H: ${product.dimensions.height}
            </span>
          </div>
          
          <div class="product-spec-item">
            <span class="product-spec-label">Materials</span>
            <span class="product-spec-value">${product.materials.join(', ')}</span>
          </div>
          
          <div class="product-spec-item">
            <span class="product-spec-label">Finishes</span>
            <span class="product-spec-value">${product.finishes.join(', ')}</span>
          </div>
          
          <div class="product-spec-item">
            <span class="product-spec-label">Lead Time</span>
            <span class="product-spec-value">${product.leadTime}</span>
          </div>
          
          <div class="product-spec-item">
            <span class="product-spec-label">Warranty</span>
            <span class="product-spec-value">${product.warranty}</span>
          </div>
        </div>
        
        <!-- Care Instructions -->
        <div class="product-care">
          <h3 class="product-care-title">Care Instructions</h3>
          <p class="product-care-text">${product.care}</p>
        </div>
        
        <!-- CTAs -->
        <div class="product-actions">
          <a href="/contact.html?product=${product.id}" class="btn btn-primary" style="flex: 1;">
            Request Quote
          </a>
          <a href="tel:+256700000000" class="btn btn-outline" style="flex: 1;">
            <span>📞</span> Call Us
          </a>
          <a href="https://wa.me/256700000000?text=I'm interested in ${encodeURIComponent(product.title)}" 
             class="btn btn-outline" style="flex: 1;">
            <span>💬</span> WhatsApp
          </a>
        </div>
        
        <!-- Additional Info -->
        <div class="product-additional-info">
          <p><strong>Need customization?</strong> We can modify dimensions, materials, and finishes to match your exact requirements.</p>
          <p><strong>Delivery:</strong> Available throughout Uganda. Installation services available.</p>
        </div>
      </div>
    </div>
  `;
  
  // Initialize product gallery carousel
  const carouselElement = document.getElementById('productGalleryCarousel');
  if (carouselElement) {
    const galleryCarousel = new Carousel(carouselElement, {
      slidesToShow: 1,
      autoPlay: false,
      loop: true,
      showDots: true,
      showArrows: true
    });
  
    // Add thumbnail click handlers to sync with carousel
    document.querySelectorAll('.product-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const index = parseInt(thumb.dataset.index);
        galleryCarousel.goToSlide(index);
        document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  }
}

// Render related products
function renderRelatedProducts(currentProduct) {
  const relatedProductsEl = document.getElementById('relatedProducts');
  
  // Get products from same category (excluding current product)
  let related = allProducts
    .concat(additionalProducts)
    .filter(p => p.categorySlug === currentProduct.categorySlug && p.id !== currentProduct.id)
    .slice(0, 4);
  
  // If not enough, add random products
  if (related.length < 4) {
    const remaining = allProducts
      .concat(additionalProducts)
      .filter(p => p.id !== currentProduct.id && !related.includes(p))
      .slice(0, 4 - related.length);
    related = related.concat(remaining);
  }
  
  relatedProductsEl.innerHTML = related.map((product, index) => {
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
          ${priceHTML}
          <a href="/product-detail.html?id=${product.id}" class="btn btn-outline" style="width: 100%;">View Details</a>
        </div>
      </div>
    `;
  }).join('');
  
  // Re-initialize scroll animations for dynamically added content
  setTimeout(() => {
    initScrollAnimations();
  }, 100);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Initialize animations
  initScrollAnimations();
  initSmoothScroll();
  
  const productId = getProductId();
  const product = allProducts.find(p => p.id === productId);
  
  if (product) {
    renderProductDetail(product);
    renderRelatedProducts(product);
    
    // Re-initialize animations after content is loaded
    setTimeout(() => {
      initScrollAnimations();
    }, 100);
  } else {
    document.getElementById('productDetail').innerHTML = `
      <div style="text-align: center; padding: 48px 0;">
        <h2>Product Not Found</h2>
        <p style="margin: 16px 0;">The product you're looking for doesn't exist.</p>
        <a href="/products.html" class="btn btn-primary">Browse All Products</a>
      </div>
    `;
  }
  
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
