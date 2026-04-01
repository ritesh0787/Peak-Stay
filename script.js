// ==================================
// Mobile Navigation Toggle
// ==================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinkItems = navLinks.querySelectorAll('a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// ==================================
// Navbar Background on Scroll
// ==================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ==================================
// Smooth Scroll for Navigation Links
// ==================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================================
// Contact Form Handling
// ==================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            country: document.getElementById('country').value,
            package: document.getElementById('package').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString()
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.country || !formData.message) {
            showFormStatus('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormStatus('Please enter a valid email address.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            // Simulate form submission (replace this with your actual endpoint)
            // const response = await fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // });

            // For demo purposes, we'll simulate success
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Show success message
            showFormStatus('Thank you for your inquiry! We will contact you within 24 hours.', 'success');
            contactForm.reset();
        } catch (error) {
            showFormStatus('Oops! Something went wrong. Please try again or contact us directly.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        formStatus.style.display = 'none';
    }, 5000);
}

// ==================================
// Booking Modal
// ==================================
const bookingModal = document.getElementById('bookingModal');
const closeModalBtn = document.getElementById('closeModal');
const bookingForm = document.getElementById('bookingForm');
const packageNameInput = document.getElementById('packageName');

function openBooking(packageName) {
    if (bookingModal && packageNameInput) {
        packageNameInput.value = packageName;
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('arrivalDate').min = today;
        document.getElementById('departureDate').min = today;
    }
}

function closeBookingModal() {
    if (bookingModal) {
        bookingModal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeBookingModal);
}

// Close modal when clicking outside
if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
        closeBookingModal();
    }
});

// Booking form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('bookingEmail').value,
            travelers: document.getElementById('travelers').value,
            packageName: document.getElementById('packageName').value,
            arrivalDate: document.getElementById('arrivalDate').value,
            departureDate: document.getElementById('departureDate').value,
            specialRequests: document.getElementById('specialRequests').value,
            timestamp: new Date().toISOString()
        };

        // Validation
        if (!formData.fullName || !formData.email || !formData.travelers ||
            !formData.packageName || !formData.arrivalDate || !formData.departureDate) {
            alert('Please fill in all required fields.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Date validation
        if (new Date(formData.departureDate) <= new Date(formData.arrivalDate)) {
            alert('Departure date must be after arrival date.');
            return;
        }

        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;

        try {
            // Simulate booking submission
            await new Promise(resolve => setTimeout(resolve, 1500));

            alert(`Thank you, ${formData.fullName}! Your booking request for "${formData.packageName}" has been received. We will contact you shortly to confirm your reservation.`);
            closeBookingModal();
            bookingForm.reset();
        } catch (error) {
            alert('An error occurred. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ==================================
// Intersection Observer for Animations
// ==================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animate-in class styles dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);

// ==================================
// Year in Footer
// ==================================
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.textContent = yearElement.textContent.replace('2026', currentYear);
}

// ==================================
// Set today as minimum date for booking
// ==================================
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    const arrivalDate = document.getElementById('arrivalDate');
    const departureDate = document.getElementById('departureDate');

    if (arrivalDate) arrivalDate.min = today;
    if (departureDate) departureDate.min = today;

    // Update departure date min when arrival date changes
    if (arrivalDate) {
        arrivalDate.addEventListener('change', () => {
            if (departureDate) {
                departureDate.min = arrivalDate.value;
                if (departureDate.value < arrivalDate.value) {
                    departureDate.value = arrivalDate.value;
                }
            }
        });
    }
});

// ==================================
// Accessibility: Keyboard navigation for modal
// ==================================
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

if (bookingModal) {
    trapFocus(bookingModal);
}

// ==================================
// Performance: Lazy load images (if you add real images)
// ==================================
if ('loading' in HTMLImageElement.prototype) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const lazyImageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                lazyImageObserver.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => lazyImageObserver.observe(img));
}

// ==================================
// Form Input Enhancement
// ==================================
document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Add focus styles
const inputFocusStyle = document.createElement('style');
inputFocusStyle.textContent = `
    .form-group.focused label {
        color: var(--primary-color);
    }
`;
document.head.appendChild(inputFocusStyle);

console.log('PeakStay website loaded successfully!');
