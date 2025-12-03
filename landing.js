// Landing Page JavaScript

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80; // Account for fixed navbar
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Preview Tab Switching
const previewTabs = document.querySelectorAll('.preview-tab');
const previewPanels = document.querySelectorAll('.preview-panel');

previewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const previewId = tab.dataset.preview;

        // Update active tab
        previewTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update active panel
        previewPanels.forEach(panel => panel.classList.remove('active'));
        document.getElementById(previewId).classList.add('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.problem-card, .feature-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observe impact stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const number = entry.target.querySelector('.impact-number');
            const text = number.textContent;
            const match = text.match(/\d+/);

            if (match) {
                const target = parseInt(match[0]);
                number.textContent = '0';
                animateCounter(number, target);
                entry.target.dataset.animated = 'true';
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.impact-item').forEach(item => {
    statsObserver.observe(item);
});

// Add hover effect to CTA buttons
document.querySelectorAll('.btn-primary-large, .btn-secondary-large').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroContent && scrolled < 600) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / 800);
    }

    if (heroVisual && scrolled < 600) {
        heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Auto-rotate preview tabs (optional - can be disabled)
let currentTabIndex = 0;
const autoRotateInterval = 5000; // 5 seconds

function autoRotateTabs() {
    const tabs = Array.from(previewTabs);
    currentTabIndex = (currentTabIndex + 1) % tabs.length;
    tabs[currentTabIndex].click();
}

// Uncomment to enable auto-rotation
// setInterval(autoRotateTabs, autoRotateInterval);

// Pause auto-rotation on hover
document.querySelector('.solution-preview')?.addEventListener('mouseenter', () => {
    // clearInterval(autoRotateTimer);
});

// Mobile menu toggle (if needed in future)
const createMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.style.display = 'none';

    if (window.innerWidth < 768) {
        menuToggle.style.display = 'block';
        document.querySelector('.nav-container').insertBefore(menuToggle, navLinks);
    }

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
    });
};

// Lazy load effect for mockup window
const mockupWindow = document.querySelector('.mockup-window');
if (mockupWindow) {
    const mockupObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInRight 0.8s ease-out';
            }
        });
    }, { threshold: 0.2 });

    mockupObserver.observe(mockupWindow);
}

// Track CTA clicks (analytics placeholder)
document.querySelectorAll('a[href="app.html"]').forEach(link => {
    link.addEventListener('click', (e) => {
        // Analytics tracking would go here
        console.log('CTA clicked: Launch App');
        // Example: gtag('event', 'click', { 'event_category': 'CTA', 'event_label': 'Launch App' });
    });
});

// Add active state to nav links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinksArray = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: var(--primary-orange);
        position: relative;
    }

    .nav-links a.active::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        right: 0;
        height: 2px;
        background: var(--primary-orange);
    }

    .mobile-menu-toggle {
        display: none;
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--text-primary);
        cursor: pointer;
    }

    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: block !important;
        }

        .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 1rem;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s ease;
        }

        .nav-links.mobile-open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
        }
    }
`;
document.head.appendChild(style);

// Initialize mobile menu on load
window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// Add entrance animation to hero stats
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    setTimeout(() => {
        heroStats.style.opacity = '1';
        heroStats.style.transform = 'translateY(0)';
    }, 400);

    heroStats.style.opacity = '0';
    heroStats.style.transform = 'translateY(20px)';
    heroStats.style.transition = 'all 0.6s ease-out';
}

// Log initialization
console.log('EG STC CalWin Landing Page initialized');
console.log('Ready to rebuild trust in pricing');

// Easter egg: Konami code for developers
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);

        setTimeout(() => {
            document.body.style.animation = '';
            rainbowStyle.remove();
        }, 5000);

        console.log('🎉 Easter egg activated! Trust level: MAXIMUM!');
    }
});
