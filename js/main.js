// UniqueService24 Marketing Site - Main Scripts

function initMarketingSite() {
    // Initialize AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            easing: 'ease-out-cubic'
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.us24-navbar');
    if (navbar) {
        window.removeEventListener('scroll', handleNavbarScroll);
        window.addEventListener('scroll', handleNavbarScroll);
        handleNavbarScroll();
    }

    // Mobile nav link click - close menu
    const navLinks = document.querySelectorAll('#mainNav a');
    navLinks.forEach(link => {
        link.removeEventListener('click', closeMobileNavMenu);
        link.addEventListener('click', closeMobileNavMenu);
    });

    if (!window.us24MenuOutsideBound) {
        document.addEventListener('click', closeMobileNavOnOutsideClick);
        window.us24MenuOutsideBound = true;
    }

    // Animated counters
    initCounters();

    // Contact form handler (FormSubmit.co)
    handleContactForm();

    // Current year in footer
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

function handleNavbarScroll() {
    const navbar = document.querySelector('.us24-navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function closeMobileNavMenu() {
    if (window.innerWidth >= 992) return;
    const collapse = document.getElementById('mainNav');
    const toggler = document.querySelector('.navbar-toggler');
    if (!collapse || !collapse.classList.contains('show')) return;

    if (window.bootstrap && bootstrap.Collapse) {
        bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).hide();
    } else {
        collapse.classList.remove('show');
    }

    toggler?.classList.add('collapsed');
    toggler?.setAttribute('aria-expanded', 'false');
}

function closeMobileNavOnOutsideClick(event) {
    const navbar = document.querySelector('.us24-navbar');
    if (!navbar || navbar.contains(event.target)) return;
    closeMobileNavMenu();
}

function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length === 0) return;

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-counter'));
                const duration = 2000;
                const start = performance.now();

                const updateCounter = (currentTime) => {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(easeOut * target);
                    counter.textContent = current.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

function handleContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('submitted') === 'true') {
        showFormMessage('Thank you! Your enquiry has been sent. We will contact you soon.', 'success');
        if (window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    contactForm.removeEventListener('submit', onContactSubmit);
    contactForm.addEventListener('submit', onContactSubmit);
}

function onContactSubmit() {
    showFormMessage('Sending your enquiry... Please wait.', 'success');
}

function showFormMessage(text, type) {
    const messageEl = document.getElementById('formMessage');
    if (messageEl) {
        messageEl.className = `us24-alert us24-alert-${type}`;
        messageEl.textContent = text;
        messageEl.style.display = 'block';
    }
}

// Keep backward compatibility for static HTML
document.addEventListener('DOMContentLoaded', initMarketingSite);
