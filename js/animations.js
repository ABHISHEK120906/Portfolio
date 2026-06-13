// ============================================
// ANIMATIONS JS - ANIMATION LOGIC
// ============================================

class AnimationController {
    constructor() {
        this.initParallaxEffect();
        this.initHoverAnimations();
        this.initScrollTriggerAnimations();
        this.initStaggerAnimations();
    }

    // ============================================
    // PARALLAX EFFECT
    // ============================================
    initParallaxEffect() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        if (parallaxElements.length === 0) return;

        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const scrollPosition = window.pageYOffset;
                const elementOffset = element.offsetTop;
                const distance = scrollPosition - elementOffset;
                const parallaxValue = distance * 0.5;

                element.style.transform = `translateY(${parallaxValue}px)`;
            });
        }, { passive: true });
    }

    // ============================================
    // HOVER ANIMATIONS
    // ============================================
    initHoverAnimations() {
        const cards = document.querySelectorAll('.glass');
        const buttons = document.querySelectorAll('.btn');
        const skillTags = document.querySelectorAll('.skill-tag');

        // Card hover effects
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.animation = 'glow 0.6s ease-in-out';
            });

            card.addEventListener('mouseleave', () => {
                card.style.animation = 'none';
            });
        });

        // Button hover effects
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'translateY(-2px)';
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translateY(0)';
            });
        });

        // Skill tag hover effects
        skillTags.forEach(tag => {
            tag.addEventListener('mouseenter', () => {
                tag.style.transform = 'translateY(-2px) scale(1.05)';
            });

            tag.addEventListener('mouseleave', () => {
                tag.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // ============================================
    // SCROLL TRIGGER ANIMATIONS
    // ============================================
    initScrollTriggerAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos]');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ============================================
    // STAGGER ANIMATIONS
    // ============================================
    initStaggerAnimations() {
        const gridContainers = document.querySelectorAll('.skills-tags, .ai-tools-grid, .projects-grid');

        gridContainers.forEach(container => {
            const children = container.children;
            Array.from(children).forEach((child, index) => {
                child.style.animationDelay = `${index * 50}ms`;
            });
        });
    }

    // ============================================
    // SCROLL PROGRESS BAR
    // ============================================
    createScrollProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #7c3aed, #2563eb);
            z-index: 1000;
            box-shadow: 0 0 10px rgba(124, 58, 237, 0.5);
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        }, { passive: true });
    }

    // ============================================
    // SMOOTH SCROLL BEHAVIOR
    // ============================================
    initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);
                if (!target) return;

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });
    }

    // ============================================
    // FADE IN ON LOAD
    // ============================================
    initFadeInOnLoad() {
        const elements = document.querySelectorAll('body > *');
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.animation = `fadeIn 0.6s ease-out forwards`;
            el.style.animationDelay = `${index * 50}ms`;
        });
    }

    // ============================================
    // SECTION VISIBILITY TRACKING
    // ============================================
    initSectionTracking() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${activeId}`) {
                            link.classList.add('active');
                            link.style.color = '#f8fafc';
                        }
                    });
                }
            });
        }, { threshold: 0.3 });

        sections.forEach(section => observer.observe(section));
    }
}

// Initialize animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const animator = new AnimationController();
        animator.initSmoothScroll();
        animator.createScrollProgressBar();
        animator.initFadeInOnLoad();
        animator.initSectionTracking();
    });
} else {
    const animator = new AnimationController();
    animator.initSmoothScroll();
    animator.createScrollProgressBar();
    animator.initFadeInOnLoad();
    animator.initSectionTracking();
}
