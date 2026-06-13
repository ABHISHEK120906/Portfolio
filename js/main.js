// ============================================
// MAIN JS - CORE FUNCTIONALITY
// ============================================

class PortfolioApp {
    constructor() {
        this.initTypewriter();
        this.initCountUp();
        this.initVisitorCounter();
        this.initImageFallbacks();
        this.initCertificateModal();
        this.initMobileMenu();
        this.initFormHandling();
        this.initScrollAnimations();
    }

    // ============================================
    // TYPEWRITER EFFECT
    // ============================================
    initTypewriter() {
        const typewriter = document.getElementById('typewriter');
        if (!typewriter) return;

        const strings = [
            'Full Stack Developer',
            'Data Analyst',
            'Hackathon Builder',
            'BCA @ GH Raisoni Skilltech University, Nagpur'
        ];

        let stringIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const speed = 80;
        const deleteSpeed = 40;
        const delayBetweenStrings = 1200;

        const type = () => {
            const currentString = strings[stringIndex];
            const currentChar = currentString[charIndex];

            if (isDeleting) {
                typewriter.textContent = currentString.substring(0, charIndex);
                charIndex--;

                if (charIndex < 0) {
                    isDeleting = false;
                    stringIndex = (stringIndex + 1) % strings.length;
                    charIndex = 0;
                    setTimeout(type, 200);
                    return;
                }
                setTimeout(type, deleteSpeed);
            } else {
                typewriter.textContent = currentString.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentString.length) {
                    isDeleting = true;
                    setTimeout(type, delayBetweenStrings);
                    return;
                }
                setTimeout(type, speed);
            }
        };

        type();
    }

    // ============================================
    // COUNT UP ANIMATION
    // ============================================
    initCountUp() {
        const countUpElements = document.querySelectorAll('.count-up');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCountUp(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        countUpElements.forEach(el => observer.observe(el));
    }

    animateCountUp(element) {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const update = () => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
            } else {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            }
        };

        update();
    }

    // ============================================
    // VISITOR COUNTER
    // ============================================
    initVisitorCounter() {
        const visitorCount = document.getElementById('visitorCount');
        if (!visitorCount) return;

        fetch('https://api.countapi.xyz/hit/abhishek-mutthalkar/visits')
            .then(response => response.json())
            .then(data => {
                visitorCount.textContent = data.value.toLocaleString();
            })
            .catch(error => {
                console.error('Error fetching visitor count:', error);
                visitorCount.textContent = '0';
            });
    }

    // ============================================
    // IMAGE FALLBACKS
    // ============================================
    initImageFallbacks() {
        const profileImg = document.getElementById('profileImg');
        const profileFallback = document.getElementById('profileFallback');
        const aboutImg = document.getElementById('aboutImg');
        const aboutFallback = document.getElementById('aboutFallback');

        if (profileImg) {
            profileImg.addEventListener('error', () => {
                profileImg.style.display = 'none';
                if (profileFallback) profileFallback.style.display = 'grid';
            });
        }

        if (aboutImg) {
            aboutImg.addEventListener('error', () => {
                aboutImg.style.display = 'none';
                if (aboutFallback) aboutFallback.style.display = 'grid';
            });
        }

        // Certificate images fallback
        const certImages = document.querySelectorAll('.cert-img');
        certImages.forEach(img => {
            img.addEventListener('error', () => {
                img.style.display = 'none';
            });
        });
    }

    // ============================================
    // CERTIFICATE MODAL
    // ============================================
    initCertificateModal() {
        const modal = document.getElementById('certModal');
        const modalImage = document.getElementById('modalImage');
        const modalClose = document.getElementById('modalClose');
        const certCards = document.querySelectorAll('.cert-img');

        if (!modal) return;

        certCards.forEach(img => {
            img.addEventListener('click', () => {
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        modalClose?.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ============================================
    // MOBILE MENU
    // ============================================
    initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger) return;

        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // ============================================
    // FORM HANDLING
    // ============================================
    initFormHandling() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name')?.value;
            const email = document.getElementById('email')?.value;
            const message = document.getElementById('message')?.value;

            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }

            // Here you can add your form submission logic
            console.log('Form submitted:', { name, email, message });
            alert('Thank you for your message! I will get back to you soon.');
            form.reset();
        });
    }

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    initScrollAnimations() {
        // Initialize AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                easing: 'ease-out-cubic'
            });
        }

        // Navbar background change on scroll
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.style.background = 'rgba(10, 10, 15, 0.95)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(10, 10, 15, 0.85)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortfolioApp();
    });
} else {
    new PortfolioApp();
}
