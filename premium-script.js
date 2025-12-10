// Premium Landing Page - JavaScript
// Advanced Interactions & Animations

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new ThemeManager();
    new SmoothScroll();
    new ScrollAnimations();
    new NavbarScroll();
    new BackgroundEffects();
    new InteractiveAnimations();
});

// ============================================
// BACKGROUND EFFECTS - Particles, Glow, Sparkles
// ============================================

class BackgroundEffects {
    constructor() {
        this.init();
    }

    init() {
        this.createAnimatedBackground();
        this.createParticlesContainer();
        this.createFloatingParticles();
        this.createHoverGlow();
    }

    createAnimatedBackground() {
        const animatedBg = document.createElement('div');
        animatedBg.className = 'animated-bg';
        document.body.prepend(animatedBg);
    }

    createParticlesContainer() {
        const container = document.createElement('div');
        container.className = 'particles-container';
        container.id = 'particles';
        document.body.prepend(container);
    }

    createFloatingParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const colors = ['particle-purple', 'particle-pink', 'particle-cyan'];
        const particleCount = 15;

        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.spawnParticle(container, colors);
            }, i * 2000);
        }

        // Continuously spawn new particles
        setInterval(() => {
            this.spawnParticle(container, colors);
        }, 3000);
    }

    spawnParticle(container, colors) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;

        particle.className = `particle ${color}`;
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-duration: ${duration}s;
        `;

        container.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    createHoverGlow() {
        const glow = document.createElement('div');
        glow.className = 'hover-glow';
        glow.id = 'hoverGlow';
        document.body.appendChild(glow);

        document.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });

        document.addEventListener('mouseenter', () => {
            glow.classList.add('active');
        });

        document.addEventListener('mouseleave', () => {
            glow.classList.remove('active');
        });

        // Show glow when mouse is over interactive elements
        const interactiveElements = document.querySelectorAll(
            '.project-card, .skill-category, .experience-card, .cert-card, .activity-card, .btn-primary, .btn-secondary, .nav-link'
        );

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                glow.classList.add('active');
                glow.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                glow.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }
}

// ============================================
// INTERACTIVE ANIMATIONS - Sparkles, Ripples
// ============================================

class InteractiveAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.initClickSparkles();
        this.initRippleEffect();
        this.initCardTilt();
        this.initScrollReveal();
    }

    initClickSparkles() {
        document.addEventListener('click', (e) => {
            this.createSparkles(e.clientX, e.clientY);
        });
    }

    createSparkles(x, y) {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.className = 'sparkle';
        sparkleContainer.style.left = x + 'px';
        sparkleContainer.style.top = y + 'px';

        const sparkleCount = 8;
        for (let i = 0; i < sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle-dot';

            const angle = (i / sparkleCount) * Math.PI * 2;
            const distance = 30 + Math.random() * 30;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            sparkle.style.setProperty('--tx', tx + 'px');
            sparkle.style.setProperty('--ty', ty + 'px');

            sparkleContainer.appendChild(sparkle);
        }

        document.body.appendChild(sparkleContainer);

        setTimeout(() => {
            sparkleContainer.remove();
        }, 600);
    }

    initRippleEffect() {
        const rippleElements = document.querySelectorAll('.btn-primary, .btn-secondary, .project-link-btn, .cert-link-btn');

        rippleElements.forEach(el => {
            el.addEventListener('click', (e) => {
                this.createRipple(e.clientX, e.clientY);
            });
        });
    }

    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.transform = 'translate(-50%, -50%)';

        document.body.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    initCardTilt() {
        const cards = document.querySelectorAll('.project-card, .skill-category, .experience-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    initScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.project-card, .skill-category, .experience-card, .cert-card, .activity-card'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// Theme Manager - Dark/Light Toggle
class ThemeManager {
    constructor() {
        this.toggle = document.getElementById('themeToggle');
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.setTheme(this.theme);
        this.toggle?.addEventListener('click', () => this.toggleTheme());
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.theme = theme;
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
}

// Smooth Scroll
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const target = document.querySelector(targetId);

                if (target) {
                    const offset = 80;
                    const position = target.offsetTop - offset;
                    window.scrollTo({
                        top: position,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersect(entries),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        this.init();
    }

    init() {
        const animatedElements = document.querySelectorAll(
            '.feature-card, .tool-item, .contact-method, .section-header'
        );

        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            this.observer.observe(el);
        });
    }

    handleIntersect(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Navbar Scroll Effect
class NavbarScroll {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar?.classList.add('scrolled');
            } else {
                this.navbar?.classList.remove('scrolled');
            }
        });
    }
}

// ============================================
// CONTACT FORM - Server API with Nodemailer
// ============================================

// Form Handling - Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const btnIcon = document.getElementById('btnIcon');
        const feedback = document.getElementById('formFeedback');

        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject')?.value.trim() || 'General Inquiry';
        const message = document.getElementById('contactMessage').value.trim();

        // Validate
        if (!name || !email || !message) {
            showFeedback(feedback, 'Please fill in all required fields.', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFeedback(feedback, 'Please enter a valid email address.', 'error');
            return;
        }

        // Show loading state with helpful message
        btnText.textContent = 'Sending...';
        btnIcon.className = 'fas fa-spinner fa-spin';
        btn.disabled = true;
        showFeedback(feedback, 'Please wait, this may take up to 30 seconds on first load...', 'info');
        feedback.style.display = 'block';

        try {
            // Create timeout controller (60 seconds for free tier wake-up)
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 60000);

            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            const data = await response.json();

            if (response.ok && data.success) {
                // Success
                btnText.textContent = 'Sent Successfully!';
                btnIcon.className = 'fas fa-check';
                btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                showFeedback(feedback, 'Your message has been sent successfully! I will get back to you soon.', 'success');
                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    btnText.textContent = 'Send Message';
                    btnIcon.className = 'fas fa-paper-plane';
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            } else {
                throw new Error(data.message || 'Failed to send message');
            }

        } catch (error) {
            console.error('Contact form error:', error);
            btnText.textContent = 'Try Again';
            btnIcon.className = 'fas fa-exclamation-circle';
            btn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';

            let errorMsg = 'Failed to send message. Please try again or email directly at ashokkumarboya93@gmail.com';
            if (error.name === 'AbortError') {
                errorMsg = 'Request timed out. Please try again.';
            }
            showFeedback(feedback, error.message || errorMsg, 'error');
            btn.disabled = false;

            // Reset button after 3 seconds
            setTimeout(() => {
                btnText.textContent = 'Send Message';
                btnIcon.className = 'fas fa-paper-plane';
                btn.style.background = '';
            }, 3000);
        }
    });
}

// Show feedback message
function showFeedback(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.className = `form-feedback ${type}`;
    element.style.display = 'block';

    // Auto-hide after 5 seconds for success
    if (type === 'success') {
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

// Parallax Effect on Hero
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const orbs = document.querySelectorAll('.gradient-orb');

    orbs.forEach((orb, index) => {
        const speed = 0.1 * (index + 1);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add hover sound effect (optional)
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-3px) scale(1.02)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

console.log('✨ Premium Landing Page Loaded Successfully!');
