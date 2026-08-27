// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Health Check Form Handling 
const healthCheckForm = document.getElementById('healthCheckForm');
const formMessage = document.getElementById('formMessage');

healthCheckForm.addEventListener('submit', function(e) {

    formMessage.textContent = 'Thanks! We\'ll send your free health check within 24–48 hours.';
    formMessage.className = 'form-message success';
    formMessage.style.display = 'block';

    setTimeout(() => {
        healthCheckForm.reset();
    }, 1000);

    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 7000);
});

// Scroll-reveal animation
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

document.querySelectorAll('.check-card, .step-card, .form-container').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});