// Particle System for Animated Background
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 100;
    this.mouse = { x: 0, y: 0 };
    
    this.resize();
    this.init();
    this.animate();
    
    window.addEventListener('resize', () => this.resize());
    canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
  }
  
  resize() {
    const width = Math.min(window.innerWidth, document.documentElement.clientWidth);
    const height = window.innerHeight;
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = width + 'px';
    this.canvas.style.height = height + 'px';
  }
  
  init() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: this.getRandomColor()
      });
    }
  }
  
  getRandomColor() {
    const colors = [
      'rgba(255, 107, 0, 0.6)',  // Orange
      'rgba(0, 212, 255, 0.6)',  // Cyan
      'rgba(255, 215, 0, 0.6)',  // Gold
      'rgba(102, 126, 234, 0.6)' // Purple
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  onMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  }
  
  update() {
    for (let particle of this.particles) {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Mouse interaction
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 150) {
        const force = (150 - distance) / 150;
        particle.vx -= (dx / distance) * force * 0.02;
        particle.vy -= (dy / distance) * force * 0.02;
      }
      
      // Boundary collision
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      // Keep particles in bounds
      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
      
      // Damping
      particle.vx *= 0.99;
      particle.vy *= 0.99;
    }
  }
  
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw connections
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          this.ctx.strokeStyle = `rgba(255, 107, 0, ${0.2 * (1 - distance / 150)})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
    
    // Draw particles
    for (let particle of this.particles) {
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color.replace('0.6', particle.opacity);
      this.ctx.fill();
      
      // Glow effect
      const gradient = this.ctx.createRadialGradient(
        particle.x, particle.y, 0,
        particle.x, particle.y, particle.radius * 3
      );
      gradient.addColorStop(0, particle.color);
      gradient.addColorStop(1, 'transparent');
      this.ctx.fillStyle = gradient;
      this.ctx.fill();
    }
  }
  
  animate() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize particle system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    new ParticleSystem(canvas);
  }
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// Smooth scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const offset = 80;
    const elementPosition = section.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

function scrollToBuy() {
  scrollToSection('how-to-buy');
}

function scrollToStory() {
  scrollToSection('story');
}

// Copy contract address
function copyContract() {
  const contractAddress = '7bdPwwy7qbvzgjzR5fr5dQK3nohZ96HB5Ey8Jyaypump';
  const copySuccess = document.getElementById('copySuccess');
  
  navigator.clipboard.writeText(contractAddress).then(() => {
    copySuccess.classList.add('show');
    setTimeout(() => {
      copySuccess.classList.remove('show');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy:', err);
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = contractAddress;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    copySuccess.classList.add('show');
    setTimeout(() => {
      copySuccess.classList.remove('show');
    }, 2000);
  });
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
  });
  
  // Observe cards
  const cards = document.querySelectorAll('.step-card, .tokenomics-card, .team-card, .timeline-content');
  cards.forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
  });
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const menuList = document.querySelector('.menu-list');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    menuList.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
const menuLinks = document.querySelectorAll('.menu-list a');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      menuList.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    }
  });
});

// Add smooth scroll to anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    scrollToSection(targetId);
  });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero && scrolled < window.innerHeight) {
    const opacity = Math.max(0, 1 - scrolled / 600);
    hero.style.opacity = opacity;
  }
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// How to Buy Section - Progress Indicator
document.addEventListener('DOMContentLoaded', () => {
  const progressDots = document.querySelectorAll('.progress-dot');
  const progressLine = document.querySelector('.progress-line');
  const stepCards = document.querySelectorAll('.step-card');
  
  // Initialize first step as active
  if (progressDots.length > 0) {
    updateProgress(1);
  }
  
  // Click on progress dots
  progressDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const step = index + 1;
      updateProgress(step);
      scrollToStep(step);
    });
  });
  
  // Intersection Observer for auto-progress
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stepCard = entry.target;
        const step = parseInt(stepCard.dataset.step);
        if (step) {
          updateProgress(step);
        }
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: '-100px'
  });
  
  stepCards.forEach(card => {
    stepObserver.observe(card);
  });
  
  function updateProgress(activeStep) {
    progressDots.forEach((dot, index) => {
      const step = index + 1;
      if (step <= activeStep) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Update progress line
    if (progressLine) {
      const progress = ((activeStep - 1) / (progressDots.length - 1)) * 100;
      progressLine.style.setProperty('--progress', `${progress}%`);
      progressLine.querySelector('::after')?.style.setProperty('width', `${progress}%`);
    }
  }
  
  function scrollToStep(step) {
    const stepCard = document.querySelector(`.step-card[data-step="${step}"]`);
    if (stepCard) {
      const offset = 100;
      const elementPosition = stepCard.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
  
  // Add hover effect to progress line
  if (progressLine) {
    const progressAfter = progressLine;
    let progress = 0;
    
    const animateProgress = () => {
      progress = (progress + 0.5) % 100;
      progressAfter.style.setProperty('--progress', `${progress}%`);
      requestAnimationFrame(animateProgress);
    };
    
    // Subtle animation on load
    setTimeout(() => {
      const activeDots = document.querySelectorAll('.progress-dot.active').length;
      if (activeDots > 0) {
        const finalProgress = ((activeDots - 1) / (progressDots.length - 1)) * 100;
        progressAfter.style.width = `${finalProgress}%`;
      }
    }, 500);
  }
});

