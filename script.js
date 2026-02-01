function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    if (document.getElementById('hours')) {
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
}

// Initialize clock immediately and update every second
updateClock();
setInterval(updateClock, 1000);

// ========================
// NAVBAR FUNCTIONALITY
// ========================
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Initialize navbar state
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
    }
    
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Toggle body overflow when menu is open
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = document.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
    
    // ========================
    // SCROLL ANIMATIONS
    // ========================
    let animationElements = [];
    let progressBars = [];
    let hasInitialized = false;
    
    function initializeAnimations() {
        if (hasInitialized) return;
        
        // Collect all animatable elements
        animationElements = document.querySelectorAll(
            '.watch-card, .feature-card, .spec-item, .testimonial-card, .section-header'
        );
        
        // Collect progress bars and store their target widths
        progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width') || bar.style.width;
            bar.setAttribute('data-target', targetWidth);
            bar.style.width = '0%';
            bar.classList.remove('animated');
        });
        
        // Reset animation state for all elements
        animationElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.classList.remove('animated');
        });
        
        hasInitialized = true;
    }
    
    // Animate elements when they come into view
    function animateOnScroll() {
        animationElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.classList.add('animated');
            }
        });
        
        // Animate progress bars
        progressBars.forEach(bar => {
            const barTop = bar.getBoundingClientRect().top;
            const barVisible = 100;
            
            if (barTop < window.innerHeight - barVisible && !bar.classList.contains('animated')) {
                const targetWidth = bar.getAttribute('data-target');
                if (targetWidth) {
                    bar.classList.add('animated');
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 300);
                }
            }
        });
    }
    
    // Initialize animations after a short delay
    setTimeout(() => {
        initializeAnimations();
        animateOnScroll();
    }, 100);
    
    // Listen for scroll events with throttling
    let scrollTimer;
    window.addEventListener('scroll', function() {
        if (scrollTimer) return;
        
        scrollTimer = setTimeout(function() {
            animateOnScroll();
            scrollTimer = null;
        }, 50);
    });
    
    // ========================
    // COLLECTION SLIDER
    // ========================
    let currentSlide = 0;
    let slideInterval;
    const slides = document.querySelectorAll('.collection-slide');
    const sliderDots = document.querySelectorAll('.slider-dots .dot');
    
    if (slides.length > 0) {
        function updateSlider() {
            const sliderWrapper = document.querySelector('.slider-wrapper');
            if (sliderWrapper) {
                sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
            }
            
            // Update slide classes
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });
            
            // Update dot classes
            sliderDots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlider();
        }
        
        // Initialize slider
        updateSlider();
        
        // Auto slide every 5 seconds
        slideInterval = setInterval(nextSlide, 5000);
        
        // Add event listeners for navigation
        const prevBtn = document.querySelector('.prev-slide');
        const nextBtn = document.querySelector('.next-slide');
        
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        // Add event listeners for dots
        sliderDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
        
        // Pause auto-slide on hover
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
    }
    
    // ========================
    // TESTIMONIALS SLIDER
    // ========================
    let currentTestimonial = 0;
    let testimonialInterval;
    const testimonials = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    
    if (testimonials.length > 0) {
        function updateTestimonialSlider() {
            testimonials.forEach((testimonial, index) => {
                if (index === currentTestimonial) {
                    testimonial.classList.add('active');
                } else {
                    testimonial.classList.remove('active');
                }
            });
            
            testimonialDots.forEach((dot, index) => {
                if (index === currentTestimonial) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        function nextTestimonial() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonialSlider();
        }
        
        // Initialize testimonial slider
        updateTestimonialSlider();
        
        // Auto slide every 6 seconds
        testimonialInterval = setInterval(nextTestimonial, 6000);
        
        // Add event listeners for dots
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentTestimonial = index;
                updateTestimonialSlider();
                clearInterval(testimonialInterval);
                testimonialInterval = setInterval(nextTestimonial, 6000);
            });
        });
        
        // Pause auto-slide on hover
        const testimonialsSlider = document.querySelector('.testimonials-slider');
        if (testimonialsSlider) {
            testimonialsSlider.addEventListener('mouseenter', () => {
                clearInterval(testimonialInterval);
            });
            
            testimonialsSlider.addEventListener('mouseleave', () => {
                clearInterval(testimonialInterval);
                testimonialInterval = setInterval(nextTestimonial, 6000);
            });
        }
    }
    
    // ========================
    // FOOTER FUNCTIONALITY
    // ========================
    // Set current year in footer
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Newsletter form
    const newsletterBtn = document.querySelector('.newsletter-btn');
    const newsletterInput = document.querySelector('.newsletter-input');
    
    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (newsletterInput.value && validateEmail(newsletterInput.value)) {
                // Show success message
                newsletterInput.value = '';
                newsletterInput.placeholder = 'Thank you for subscribing!';
                newsletterInput.style.borderColor = 'rgba(76, 175, 80, 0.5)';
                
                setTimeout(() => {
                    newsletterInput.placeholder = 'Your email address';
                    newsletterInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }, 3000);
            } else {
                newsletterInput.style.borderColor = 'rgba(244, 67, 54, 0.5)';
                newsletterInput.placeholder = 'Please enter a valid email';
                
                setTimeout(() => {
                    newsletterInput.placeholder = 'Your email address';
                    newsletterInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }, 3000);
            }
        });
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ========================
    // ADDITIONAL FIXES
    // ========================
    
    // Fix button ripple effects (remove conflicting inline styles)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        // Remove any existing ripple styles
        const style = document.createElement('style');
        if (!document.getElementById('ripple-styles')) {
            style.id = 'ripple-styles';
            style.textContent = `
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: scale(0);
                    animation: ripple-animation 0.6s linear;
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
        }
        
        button.addEventListener('mouseenter', function(e) {
            // Check if button is disabled or already has ripple
            if (this.classList.contains('disabled') || this.querySelector('.ripple')) {
                return;
            }
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // Fix watch card hover effects
    const watchCards = document.querySelectorAll('.watch-card');
    watchCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.watch-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.watch-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
            }
        });
    });
    
    // Initialize parallax effects
    const particles = document.querySelector('.particles');
    if (particles) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            particles.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    }
    
    // Fix feature card floating dots
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        const dot = card.querySelector('.floating-dot');
        if (dot) {
            dot.style.animation = 'float 3s infinite ease-in-out';
        }
    });
    
    // Force a reflow to trigger initial animations
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========================
// PAGE LOAD ANIMATIONS
// ========================
window.addEventListener('load', function() {
    // Ensure all images are loaded before triggering animations
    const images = document.querySelectorAll('img');
    let imagesLoaded = 0;
    
    if (images.length === 0) {
        return;
    }
    
    images.forEach(img => {
        if (img.complete) {
            imagesLoaded++;
        } else {
            img.addEventListener('load', () => {
                imagesLoaded++;
                if (imagesLoaded === images.length) {
                    // All images loaded
                    document.body.classList.add('images-loaded');
                }
            });
        }
    });
    
    if (imagesLoaded === images.length) {
        document.body.classList.add('images-loaded');
    }
    
    // Fix for any remaining visibility issues
    setTimeout(() => {
        document.querySelectorAll('.watch-card, .feature-card, .spec-item').forEach(el => {
            el.style.visibility = 'visible';
        });
    }, 500);
});

// ========================
// ERROR HANDLING
// ========================
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
});