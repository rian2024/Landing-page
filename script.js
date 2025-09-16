// Smooth scroll function
function scrollToContato() {
    document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function () {
    document.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();

        // Add loading animation to button
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;

        // Simulate sending (replace with real API call)
        setTimeout(() => {
            alert("✅ Obrigado pelo contato! Em breve retornaremos.");
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
});

// Dark mode toggle
const toggleBtn = document.getElementById("dark-toggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem('darkMode', 'true');
    } else {
        toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('darkMode', 'false');
    }
});

// Load dark mode preference
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navbar = document.getElementById('navbar');

mobileMenuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');

    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on links
navbar.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        navbar.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Hero animation on load
window.addEventListener('load', () => {
    document.querySelector('.hero').classList.add('show');
});

// Advanced scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered animation delay
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.card, .step, .faq-item');
animatedElements.forEach((el, index) => {
    el.classList.add('fade-in');
    el.style.animationDelay = `${index * 0.1}s`;
    observer.observe(el);
});

// Floating elements animation
const floatingElements = document.querySelectorAll('.hero-img img, .whatsapp-float');
floatingElements.forEach(el => {
    el.classList.add('floating');
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    element.innerHTML = '';
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect
window.addEventListener('load', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-text h1');
        const originalText = heroTitle.innerHTML;
        typeWriter(heroTitle, originalText, 80);
    }, 500);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll progress indicator
window.addEventListener('scroll', () => {
    const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.documentElement.style.setProperty('--scroll-progress', `${scrolled}%`);
});

// Parallax effect for background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body::before');
    const speed = scrolled * 0.5;

    document.documentElement.style.setProperty('--parallax-offset', `${speed}px`);
});
