/**
 * ChronoNAD+ Landing Page - Main JavaScript
 * Handles all interactive elements and animations
 */

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initHeroSequence();
    initSmoothScroll();
    initScrollAnimations();
    initChart();
    initDemoControls();
    initMetricAnimations();
    initNavbarScroll();
});

/**
 * Cinematic Hero Sequence
 * 
 * TIMING BREAKDOWN:
 * 0.0s - Video starts playing automatically
 * 8.0s - Video fades out (1 second fade)
 * 8.0s - Background image fades in (1 second fade)
 * 8.5s - Hero content starts sliding in from left
 * 8.6s - Title appears
 * 8.8s - Subtitle appears
 * 9.0s - Feature icons appear
 * 9.2s - Feature icon 1 fades up
 * 9.35s - Feature icon 2 fades up
 * 9.5s - Feature icon 3 fades up
 * 9.3s - CTA button appears
 * 
 * SEAMLESS EXPERIENCE:
 * - Video plays for exactly 8 seconds
 * - Smooth crossfade to static background image
 * - Content elegantly slides in from the left
 * - Staggered animations create premium feel
 * - If video autoplay fails, content shows immediately
 * 
 * CUSTOMIZATION:
 * - Replace 'assets/hero.mp4' with your 8-second video
 * - Replace gradient in CSS with 'hero-image.jpg' for custom background
 * - Adjust timing by changing setTimeout values
 */
function initHeroSequence() {
    const heroVideo = document.getElementById('heroVideo');
    const heroImageBg = document.getElementById('heroImageBg');
    const heroContent = document.getElementById('heroContent');
    
    if (!heroVideo || !heroImageBg || !heroContent) return;
    
    // Start playing the video
    heroVideo.play().catch(err => {
        console.log('Video autoplay failed:', err);
        // If autoplay fails, immediately show the image and content
        showImageAndContent();
    });
    
    // After 8 seconds, transition to image and show content
    setTimeout(() => {
        showImageAndContent();
    }, 8000);
    
    function showImageAndContent() {
        // Fade out video
        heroVideo.classList.add('fade-out');
        
        // Fade in background image
        heroImageBg.classList.add('show');
        
        // Pause and hide video after fade
        setTimeout(() => {
            heroVideo.pause();
            heroVideo.style.display = 'none';
        }, 1000);
        
        // Reveal content with elegant animation
        setTimeout(() => {
            heroContent.classList.add('show');
        }, 500); // Start content animation 500ms after image starts fading in
    }
}

/**
 * Smooth scroll for navigation links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll animations using Intersection Observer
 */
function initScrollAnimations() {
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
    
    // Observe info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe enzyme cards
    const enzymeCards = document.querySelectorAll('.enzyme-card');
    enzymeCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
    
    // Observe flow steps
    const flowSteps = document.querySelectorAll('.flow-step');
    flowSteps.forEach((step, index) => {
        step.classList.add('animate-on-scroll');
        step.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(step);
    });
    
    // Observe metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
}

/**
 * Initialize NAD+ Chart
 */
let nadChart = null;

function initChart() {
    const canvas = document.getElementById('nadChart');
    if (!canvas) return;
    
    nadChart = new SimpleChart(canvas, window.chartConfigs.before);
    nadChart.init();
}

/**
 * Demo control buttons (Before/After)
 */
function initDemoControls() {
    const demoButtons = document.querySelectorAll('.demo-button');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            demoButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the state (before/after)
            const state = this.getAttribute('data-state');
            
            // Update chart
            if (nadChart) {
                nadChart.update(window.chartConfigs[state]);
            }
            
            // Update metrics
            updateMetrics(state);
        });
    });
}

/**
 * Update metric values based on state
 */
function updateMetrics(state) {
    const metrics = {
        before: {
            energy: 45,
            dna: 38,
            cellular: 52
        },
        after: {
            energy: 92,
            dna: 87,
            cellular: 94
        }
    };
    
    const values = metrics[state];
    
    animateNumber('energyMetric', values.energy);
    animateNumber('dnaMetric', values.dna);
    animateNumber('cellularMetric', values.cellular);
}

/**
 * Animate number counting
 */
function animateNumber(elementId, targetValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const startValue = parseInt(element.textContent) || 0;
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out-cubic)
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.round(startValue + (targetValue - startValue) * easedProgress);
        element.textContent = currentValue + '%';
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

/**
 * Initialize metric animations on scroll
 */
function initMetricAnimations() {
    const metricSection = document.querySelector('.science-demo');
    if (!metricSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger initial animation
                const activeButton = document.querySelector('.demo-button.active');
                if (activeButton) {
                    const state = activeButton.getAttribute('data-state');
                    updateMetrics(state);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(metricSection);
}

/**
 * Navbar scroll effect
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '15px 0';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
            navbar.style.padding = '20px 0';
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Button click handlers
 */
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-large');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Here you would typically handle the order/purchase flow
            console.log('Order button clicked!');
            alert('Thank you for your interest in ChronoNAD+! This is a demo website.');
        });
    });
});

/**
 * Parallax effect for hero section
 */
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        const heroBackground = document.querySelector('.hero-background');
        const productImage = document.querySelector('.product-image');
        
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        if (productImage) {
            productImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

/**
 * Add ripple effect styles dynamically
 */
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/**
 * Lazy load images (for when you add more images)
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

/**
 * Console log for developers
 */
console.log('%c🧬 ChronoNAD+ ', 'font-size: 20px; font-weight: bold; color: #000;');
console.log('%cPowered by CellStart - Revolutionizing Cellular Health', 'font-size: 12px; color: #666;');
