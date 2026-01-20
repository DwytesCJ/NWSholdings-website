import '../css/tokens.css';
import '../css/base.css';
import '../css/components.css';
import '../css/icons.css';
import '../css/animations.css';
import { injectIcons } from '../icons.js';
import { initScrollAnimations, initSmoothScroll } from '../utils/animations.js';

// Get base URL for assets
const BASE_URL = import.meta.env.BASE_URL || '/';

// Mock team members data
const teamMembers = [
  {
    name: 'David Mukasa',
    role: 'Founder & CEO',
    image: `${BASE_URL}assets/images/projects/team-01.jpg`,
    bio: 'With over 15 years of experience in furniture design and manufacturing.'
  },
  {
    name: 'Sarah Namukasa',
    role: 'Head of Design',
    image: `${BASE_URL}assets/images/projects/team-02.jpg`,
    bio: 'Award-winning interior designer with a passion for creating functional spaces.'
  },
  {
    name: 'James Okello',
    role: 'Production Manager',
    image: `${BASE_URL}assets/images/projects/team-03.jpg`,
    bio: 'Master craftsman ensuring quality in every piece we create.'
  },
  {
    name: 'Grace Nakato',
    role: 'Client Relations Manager',
    image: `${BASE_URL}assets/images/projects/team-04.jpg`,
    bio: 'Dedicated to ensuring exceptional customer experience and satisfaction.'
  }
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  loadTeamMembers();
  updateWorkshopImages();
  initializeMobileMenu();
  initScrollAnimations();
  initSmoothScroll();
});

// Update workshop images with correct BASE_URL
function updateWorkshopImages() {
  // Update Our Story section image
  const storyImage = document.querySelector('.slide-in-right img[alt="Workshop"]');
  if (storyImage) {
    storyImage.src = `${BASE_URL}assets/images/about/workshop-01.jpg`;
  }
  
  // Update Workshop & Capabilities section images
  const workshopImages = document.querySelectorAll('.slide-in-left img[alt="Workshop"], .slide-in-left img[alt="Craftsmanship"]');
  const workshopPaths = [
    `${BASE_URL}assets/images/about/workshop-02.jpg`,
    `${BASE_URL}assets/images/about/workshop-03.jpg`
  ];
  workshopImages.forEach((img, index) => {
    if (workshopPaths[index]) {
      img.src = workshopPaths[index];
    }
  });
}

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
