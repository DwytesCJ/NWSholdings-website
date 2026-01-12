import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/icons.css';
import '../css/animations.css';
import { injectIcons } from '../icons.js';
import { initScrollAnimations, initSmoothScroll } from '../utils/animations.js';

// Mock team members data
const teamMembers = [
  {
    name: 'David Mukasa',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'With over 15 years of experience in furniture design and manufacturing.'
  },
  {
    name: 'Sarah Namukasa',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Award-winning interior designer with a passion for creating functional spaces.'
  },
  {
    name: 'James Okello',
    role: 'Production Manager',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    bio: 'Master craftsman ensuring quality in every piece we create.'
  },
  {
    name: 'Grace Nakato',
    role: 'Client Relations Manager',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Dedicated to ensuring exceptional customer experience and satisfaction.'
  }
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  loadTeamMembers();
  initializeMobileMenu();
  initScrollAnimations();
  initSmoothScroll();
});

// Load team members
function loadTeamMembers() {
  const container = document.getElementById('teamMembers');
  if (!container) return;

  container.innerHTML = teamMembers.map(member => `
    <div class="card">
      <img src="${member.image}" alt="${member.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius-lg) var(--radius-lg) 0 0;">
      <div class="card-content text-center">
        <h3 class="card-title">${member.name}</h3>
        <p style="color: var(--color-accent); font-weight: 600; margin-bottom: var(--space-3);">${member.role}</p>
        <p class="card-text">${member.bio}</p>
      </div>
    </div>
  `).join('');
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
