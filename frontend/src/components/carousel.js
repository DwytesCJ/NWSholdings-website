/**
 * Carousel Component
 * A reusable, touch-enabled carousel with auto-play and keyboard navigation
 */

export class Carousel {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      autoPlay: options.autoPlay ?? true,
      autoPlayInterval: options.autoPlayInterval ?? 5000,
      loop: options.loop ?? true,
      showDots: options.showDots ?? true,
      showArrows: options.showArrows ?? true,
      slidesToShow: options.slidesToShow ?? 1,
      slidesToScroll: options.slidesToScroll ?? 1,
      gap: options.gap ?? 20,
      transitionDuration: options.transitionDuration ?? 500,
      ...options
    };

    this.currentIndex = 0;
    this.isTransitioning = false;
    this.autoPlayTimer = null;
    this.touchStartX = 0;
    this.touchEndX = 0;

    this.init();
  }

  init() {
    this.createCarouselStructure();
    this.setupEventListeners();
    
    if (this.options.autoPlay) {
      this.startAutoPlay();
    }

    // Pause autoplay on hover
    this.container.addEventListener('mouseenter', () => this.pauseAutoPlay());
    this.container.addEventListener('mouseleave', () => {
      if (this.options.autoPlay) this.startAutoPlay();
    });
  }

  createCarouselStructure() {
    const items = Array.from(this.container.children);
    this.totalSlides = items.length;

    // Wrap items in carousel structure
    this.container.innerHTML = '';
    this.container.classList.add('carousel-container');

    // Create track
    this.track = document.createElement('div');
    this.track.className = 'carousel-track';
    
    // Create slides
    this.slides = items.map(item => {
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';
      slide.appendChild(item);
      return slide;
    });

    this.slides.forEach(slide => this.track.appendChild(slide));
    this.container.appendChild(this.track);

    // Create navigation arrows
    if (this.options.showArrows) {
      this.createArrows();
    }

    // Create dots
    if (this.options.showDots) {
      this.createDots();
    }

    this.updateCarousel();
  }

  createArrows() {
    const prevArrow = document.createElement('button');
    prevArrow.className = 'carousel-arrow carousel-arrow-prev';
    prevArrow.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M15 18l-6-6 6-6"/>
      </svg>
    `;
    prevArrow.setAttribute('aria-label', 'Previous slide');

    const nextArrow = document.createElement('button');
    nextArrow.className = 'carousel-arrow carousel-arrow-next';
    nextArrow.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6"/>
      </svg>
    `;
    nextArrow.setAttribute('aria-label', 'Next slide');

    prevArrow.addEventListener('click', () => this.prev());
    nextArrow.addEventListener('click', () => this.next());

    this.container.appendChild(prevArrow);
    this.container.appendChild(nextArrow);
  }

  createDots() {
    this.dotsContainer = document.createElement('div');
    this.dotsContainer.className = 'carousel-dots';

    const visibleSlides = Math.ceil(this.totalSlides / this.options.slidesToShow);
    
    for (let i = 0; i < visibleSlides; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      
      if (i === 0) dot.classList.add('active');
      
      dot.addEventListener('click', () => this.goToSlide(i * this.options.slidesToScroll));
      
      this.dotsContainer.appendChild(dot);
    }

    this.container.appendChild(this.dotsContainer);
  }

  setupEventListeners() {
    // Touch events
    this.track.addEventListener('touchstart', (e) => {
      this.touchStartX = e.touches[0].clientX;
      this.pauseAutoPlay();
    });

    this.track.addEventListener('touchmove', (e) => {
      this.touchEndX = e.touches[0].clientX;
    });

    this.track.addEventListener('touchend', () => {
      this.handleSwipe();
      if (this.options.autoPlay) this.startAutoPlay();
    });

    // Keyboard navigation
    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.next();
      }
    });

    // Resize handler
    window.addEventListener('resize', () => this.updateCarousel());
  }

  handleSwipe() {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  next() {
    if (this.isTransitioning) return;

    const maxIndex = this.totalSlides - this.options.slidesToShow;
    
    if (this.currentIndex >= maxIndex) {
      if (this.options.loop) {
        this.goToSlide(0);
      }
    } else {
      this.goToSlide(this.currentIndex + this.options.slidesToScroll);
    }
  }

  prev() {
    if (this.isTransitioning) return;

    if (this.currentIndex <= 0) {
      if (this.options.loop) {
        this.goToSlide(this.totalSlides - this.options.slidesToShow);
      }
    } else {
      this.goToSlide(this.currentIndex - this.options.slidesToScroll);
    }
  }

  goToSlide(index) {
    if (this.isTransitioning) return;

    const maxIndex = this.totalSlides - this.options.slidesToShow;
    this.currentIndex = Math.max(0, Math.min(index, maxIndex));
    
    this.updateCarousel();
    this.resetAutoPlay();
  }

  updateCarousel() {
    this.isTransitioning = true;

    const slideWidth = this.slides[0].offsetWidth;
    const offset = -(this.currentIndex * (slideWidth + this.options.gap));

    this.track.style.transform = `translateX(${offset}px)`;
    this.track.style.transition = `transform ${this.options.transitionDuration}ms ease-in-out`;

    // Update dots
    if (this.options.showDots && this.dotsContainer) {
      const dots = this.dotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        const slideIndex = i * this.options.slidesToScroll;
        dot.classList.toggle('active', slideIndex === this.currentIndex);
      });
    }

    setTimeout(() => {
      this.isTransitioning = false;
    }, this.options.transitionDuration);
  }

  startAutoPlay() {
    if (!this.options.autoPlay) return;
    
    this.pauseAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      this.next();
    }, this.options.autoPlayInterval);
  }

  pauseAutoPlay() {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  resetAutoPlay() {
    if (this.options.autoPlay) {
      this.pauseAutoPlay();
      this.startAutoPlay();
    }
  }

  destroy() {
    this.pauseAutoPlay();
    // Remove event listeners and restore original structure
    this.container.innerHTML = '';
    this.slides.forEach(slide => {
      this.container.appendChild(slide.firstChild);
    });
  }
}
