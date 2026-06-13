// ============================================
// SCROLL EFFECTS JS - ADVANCED SCROLL ANIMATIONS
// ============================================

class ScrollEffectsController {
    constructor() {
        this.initScrollReveal();
        this.initCounterOnScroll();
        this.initBackgroundColorShift();
        this.initTextScaleOnScroll();
        this.initElementRotationOnScroll();
    }

    // ============================================
    // SCROLL REVEAL
    // ============================================
    initScrollReveal() {
        const reveals = document.querySelectorAll('[data-reveal]');
        if (reveals.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            observer.observe(element);
        });
    }

    // ============================================
    // COUNTER ON SCROLL
    // ============================================
    initCounterOnScroll() {
        const counters = document.querySelectorAll('[data-count]');
        if (counters.length === 0) return;

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    this.animateCounter(counter, target);
                    observer.unobserve(counter);
                }
            }, { threshold: 0.5 });
            observer.observe(counter);
        });
    }

    animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    }

    // ============================================
    // BACKGROUND COLOR SHIFT ON SCROLL
    // ============================================
    initBackgroundColorShift() {
        const sections = document.querySelectorAll('section');
        if (sections.length === 0) return;

        window.addEventListener('scroll', () => {
            const scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            const hue = scrollPercentage * 360;
            
            // Optional: Apply subtle hue rotation to sections
            sections.forEach((section, index) => {
                const sectionHue = (hue + index * 60) % 360;
                section.style.filter = `hue-rotate(${sectionHue * 0.1}deg)`;
            });
        }, { passive: true });
    }

    // ============================================
    // TEXT SCALE ON SCROLL
    // ============================================
    initTextScaleOnScroll() {
        const hero = document.querySelector('.hero');
        const heroTitle = document.querySelector('.hero-title');
        
        if (!hero || !heroTitle) return;

        window.addEventListener('scroll', () => {
            const heroHeight = hero.offsetHeight;
            const scrolled = window.scrollY;
            const scale = Math.max(0.8, 1 - scrolled / (heroHeight * 2));
            
            heroTitle.style.transform = `scale(${scale})`;
            heroTitle.style.opacity = Math.max(0.5, 1 - scrolled / heroHeight);
        }, { passive: true });
    }

    // ============================================
    // ELEMENT ROTATION ON SCROLL
    // ============================================
    initElementRotationOnScroll() {
        const rotatingElements = document.querySelectorAll('[data-rotate]');
        if (rotatingElements.length === 0) return;

        window.addEventListener('scroll', () => {
            rotatingElements.forEach(element => {
                const speed = element.dataset.rotate || 1;
                const rotation = window.scrollY * speed;
                element.style.transform = `rotate(${rotation}deg)`;
            });
        }, { passive: true });
    }

    // ============================================
    // PARALLAX SCROLLING
    // ============================================
    initParallaxScroll() {
        const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
        if (parallaxElements.length === 0) return;

        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallaxSpeed || 0.5;
                const offset = window.scrollY * speed;
                element.style.transform = `translateY(${offset}px)`;
            });
        }, { passive: true });
    }

    // ============================================
    // STICKY ELEMENT SCROLL TRIGGER
    // ============================================
    initStickyScrollTrigger() {
        const stickyElements = document.querySelectorAll('[data-sticky]');
        if (stickyElements.length === 0) return;

        stickyElements.forEach(element => {
            const offsetTop = element.offsetTop;
            window.addEventListener('scroll', () => {
                if (window.scrollY >= offsetTop) {
                    element.classList.add('sticky-active');
                } else {
                    element.classList.remove('sticky-active');
                }
            }, { passive: true });
        });
    }

    // ============================================
    // MOUSE FOLLOW EFFECT
    // ============================================
    initMouseFollowEffect() {
        const followElements = document.querySelectorAll('[data-follow]');
        if (followElements.length === 0) return;

        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            followElements.forEach(element => {
                const speed = element.dataset.follow || 0.1;
                const elementRect = element.getBoundingClientRect();
                const elementCenterX = elementRect.left + elementRect.width / 2;
                const elementCenterY = elementRect.top + elementRect.height / 2;

                const angleX = (mouseY - elementCenterY) * speed;
                const angleY = (mouseX - elementCenterX) * speed;

                element.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
            });
        }, { passive: true });
    }

    // ============================================
    // SCROLL VELOCITY DETECTION
    // ============================================
    initScrollVelocity() {
        let lastScrollY = 0;
        let scrollVelocity = 0;

        window.addEventListener('scroll', () => {
            scrollVelocity = window.scrollY - lastScrollY;
            lastScrollY = window.scrollY;

            const body = document.body;
            if (scrollVelocity > 5) {
                body.classList.add('scrolling-down');
                body.classList.remove('scrolling-up');
            } else if (scrollVelocity < -5) {
                body.classList.add('scrolling-up');
                body.classList.remove('scrolling-down');
            }
        }, { passive: true });
    }

    // ============================================
    // ELEMENT BLUR ON SCROLL
    // ============================================
    initBlurEffect() {
        const blurElements = document.querySelectorAll('[data-blur]');
        if (blurElements.length === 0) return;

        window.addEventListener('scroll', () => {
            blurElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                const blurAmount = Math.max(0, (windowHeight - elementTop) / windowHeight * 20);
                
                element.style.filter = `blur(${blurAmount}px)`;
            });
        }, { passive: true });
    }

    // ============================================
    // ELEMENT OPACITY GRADIENT
    // ============================================
    initOpacityGradient() {
        const opacityElements = document.querySelectorAll('[data-opacity-gradient]');
        if (opacityElements.length === 0) return;

        window.addEventListener('scroll', () => {
            opacityElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                const opacity = Math.max(0, Math.min(1, (windowHeight - elementTop) / windowHeight));
                
                element.style.opacity = opacity;
            });
        }, { passive: true });
    }
}

// Initialize scroll effects when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const scrollEffects = new ScrollEffectsController();
        scrollEffects.initParallaxScroll();
        scrollEffects.initMouseFollowEffect();
        scrollEffects.initScrollVelocity();
        scrollEffects.initBlurEffect();
        scrollEffects.initOpacityGradient();
        scrollEffects.initStickyScrollTrigger();
    });
} else {
    const scrollEffects = new ScrollEffectsController();
    scrollEffects.initParallaxScroll();
    scrollEffects.initMouseFollowEffect();
    scrollEffects.initScrollVelocity();
    scrollEffects.initBlurEffect();
    scrollEffects.initOpacityGradient();
    scrollEffects.initStickyScrollTrigger();
}
