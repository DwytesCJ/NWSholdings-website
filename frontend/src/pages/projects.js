import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/icons.css';
import '../css/animations.css';
import { injectIcons } from '../icons.js';
import { initScrollAnimations, initSmoothScroll } from '../utils/animations.js';

// Mock projects data
const projects = [
  {
    id: 1,
    title: 'Modern Office Fit-out - Kampala',
    category: 'office',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    description: 'Complete office renovation with custom furniture and modern design.',
    client: 'Tech Startup',
    year: '2024'
  },
  {
    id: 2,
    title: 'Luxury Home Interior - Kololo',
    category: 'residential',
    type: 'residential',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80',
    description: 'Full home furnishing with custom pieces and elegant design.',
    client: 'Private Residence',
    year: '2024'
  },
  {
    id: 3,
    title: 'Restaurant Design - Nakasero',
    category: 'hospitality',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    description: 'Custom furniture and complete fit-out for upscale restaurant.',
    client: 'Fine Dining Restaurant',
    year: '2023'
  },
  {
    id: 4,
    title: 'Corporate Office - Nakawa',
    category: 'office',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    description: 'Modern office space with ergonomic furniture and smart storage.',
    client: 'Financial Services',
    year: '2023'
  },
  {
    id: 5,
    title: 'Residential Villa - Entebbe',
    category: 'residential',
    type: 'residential',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    description: 'Luxury villa with custom woodwork and premium finishes.',
    client: 'Private Villa',
    year: '2023'
  },
  {
    id: 6,
    title: 'Hotel Lobby Renovation',
    category: 'hospitality',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
    description: 'Complete lobby transformation with custom reception desk and seating.',
    client: 'Boutique Hotel',
    year: '2023'
  },
  {
    id: 7,
    title: 'Executive Office Suite',
    category: 'office',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    description: 'Premium executive office with custom desk and built-in storage.',
    client: 'CEO Office',
    year: '2024'
  },
  {
    id: 8,
    title: 'Modern Apartment - Bugolobi',
    category: 'residential',
    type: 'residential',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    description: 'Contemporary apartment with space-saving furniture solutions.',
    client: 'Urban Apartment',
    year: '2024'
  },
  {
    id: 9,
    title: 'Café Interior Design',
    category: 'hospitality',
    type: 'commercial',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    description: 'Cozy café with custom tables, chairs, and counter design.',
    client: 'Coffee Shop',
    year: '2023'
  }
];

let currentFilter = 'all';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  loadProjects();
  initializeFilters();
  initializeMobileMenu();
  initScrollAnimations();
  initSmoothScroll();
});

// Load projects
function loadProjects(filter = 'all') {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter || p.type === filter);

  if (filteredProjects.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-16);">
        <p class="text-secondary" style="font-size: var(--font-size-lg);">No projects found in this category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects.map((project, index) => `
    <div class="card hover-lift project-card scroll-animate" data-category="${project.category}" style="animation-delay: ${index * 0.1}s;">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius-lg) var(--radius-lg) 0 0;">
      <div class="card-content">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3);">
          <span class="badge">${project.category}</span>
          <span class="text-secondary" style="font-size: var(--font-size-sm);">${project.year}</span>
        </div>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-text">${project.description}</p>
        <div style="margin-top: var(--space-4); padding-top: var(--space-4); border-top: 1px solid var(--color-border);">
          <p class="text-secondary" style="font-size: var(--font-size-sm);">
            <strong>Client:</strong> ${project.client}
          </p>
        </div>
      </div>
    </div>
  `).join('');
}

// Initialize filters
function initializeFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Filter projects
      currentFilter = filter;
      loadProjects(filter);
      
      // Re-initialize animations after filtering
      setTimeout(() => {
        initScrollAnimations();
      }, 100);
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
