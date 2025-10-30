// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        // Close mobile menu if open
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Add active class to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const formObject = {};
    
    formData.forEach((value, key) => {
        formObject[key] = value;
    });

    // Show success message (in a real application, you would send this data to a server)
    showNotification('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
    
    // Reset form
    contactForm.reset();
});

// Show notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add notification styles if they don't exist
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.innerHTML = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                border-radius: 15px;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 10000;
                max-width: 400px;
                animation: slideInRight 0.3s ease-out;
                border-left: 4px solid #6B7C32;
            }
            
            .notification-success {
                border-left-color: #6B7C32;
            }
            
            .notification-error {
                border-left-color: #e74c3c;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 15px;
            }
            
            .notification-message {
                color: #333;
                font-weight: 500;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 24px;
                color: #666;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.3s ease;
            }
            
            .notification-close:hover {
                background-color: #f0f0f0;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @media (max-width: 768px) {
                .notification {
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    // Add to page
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification && notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.about-card, .service-card, .review-card, .contact-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Add CSS for scroll animations
const scrollAnimationStyles = document.createElement('style');
scrollAnimationStyles.innerHTML = `
    .about-card,
    .service-card,
    .review-card,
    .contact-card {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.6s ease-out;
    }
    
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .service-card:nth-child(2).animate-in {
        transition-delay: 0.1s;
    }
    
    .service-card:nth-child(3).animate-in {
        transition-delay: 0.2s;
    }
    
    .review-card:nth-child(2).animate-in {
        transition-delay: 0.1s;
    }
    
    .review-card:nth-child(3).animate-in {
        transition-delay: 0.2s;
    }
`;
document.head.appendChild(scrollAnimationStyles);

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });
        
        if (img.complete) {
            img.classList.add('loaded');
        }
    });
});

// Add image loading styles
const imageStyles = document.createElement('style');
imageStyles.innerHTML = `
    img {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    img.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(imageStyles);

// Price calculator functionality
function createPriceCalculator() {
    const calculator = document.createElement('div');
    calculator.className = 'price-calculator';
    calculator.innerHTML = `
        <h4>Quick Price Calculator</h4>
        <div class="calculator-form">
            <select id="serviceType">
                <option value="boarding">Boarding ($80/day)</option>
                <option value="daycare">Daycare ($42/day)</option>
            </select>
            <input type="number" id="numDays" placeholder="Number of days" min="1" value="1">
            <label>
                <input type="checkbox" id="secondDog"> Second dog
            </label>
            <div class="calculator-result">
                <strong>Estimated Cost: <span id="totalCost">$80.00</span></strong>
            </div>
        </div>
    `;
    
    // Add calculator styles
    const calculatorStyles = document.createElement('style');
    calculatorStyles.innerHTML = `
        .price-calculator {
            background: #f8f9fa;
            padding: 25px;
            border-radius: 15px;
            margin-top: 30px;
            border-left: 4px solid #F4D03F;
        }
        
        .price-calculator h4 {
            color: #4A5D23;
            margin-bottom: 20px;
            font-size: 1.2rem;
        }
        
        .calculator-form {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .calculator-form select,
        .calculator-form input[type="number"] {
            padding: 10px 15px;
            border: 2px solid #ddd;
            border-radius: 10px;
            font-size: 14px;
        }
        
        .calculator-form label {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #666;
        }
        
        .calculator-result {
            background: white;
            padding: 15px;
            border-radius: 10px;
            text-align: center;
            color: #4A5D23;
        }
        
        #totalCost {
            color: #F39C12;
            font-size: 1.1em;
        }
    `;
    document.head.appendChild(calculatorStyles);
    
    return calculator;
}

// Add price calculator to pricing section
document.addEventListener('DOMContentLoaded', () => {
    const pricingSection = document.querySelector('.pricing-cards');
    if (pricingSection) {
        const calculator = createPriceCalculator();
        pricingSection.parentNode.appendChild(calculator);
        
        // Calculator logic
        const serviceType = document.getElementById('serviceType');
        const numDays = document.getElementById('numDays');
        const secondDog = document.getElementById('secondDog');
        const totalCost = document.getElementById('totalCost');
        
        function calculatePrice() {
            const service = serviceType.value;
            const days = parseInt(numDays.value) || 1;
            const hasSecondDog = secondDog.checked;
            
            let basePrice = service === 'boarding' ? 80 : 42;
            let total = basePrice * days;
            
            if (hasSecondDog) {
                if (service === 'boarding') {
                    total += 40 * days; // $40 extra for second dog
                } else {
                    total += (basePrice * 0.75) * days; // 25% discount for second dog
                }
            }
            
            totalCost.textContent = `$${total.toFixed(2)}`;
        }
        
        serviceType.addEventListener('change', calculatePrice);
        numDays.addEventListener('input', calculatePrice);
        secondDog.addEventListener('change', calculatePrice);
    }
});

// Add scroll-to-top button
const scrollToTopButton = document.createElement('button');
scrollToTopButton.className = 'scroll-to-top';
scrollToTopButton.innerHTML = '↑';
scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Add scroll-to-top styles
const scrollToTopStyles = document.createElement('style');
scrollToTopStyles.innerHTML = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #4A5D23, #6B7C32);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(74, 93, 35, 0.3);
    }
    
    .scroll-to-top.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .scroll-to-top:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(74, 93, 35, 0.4);
    }
    
    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
        }
    }
`;
document.head.appendChild(scrollToTopStyles);
document.body.appendChild(scrollToTopButton);

// Show/hide scroll-to-top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopButton.classList.add('visible');
    } else {
        scrollToTopButton.classList.remove('visible');
    }
});