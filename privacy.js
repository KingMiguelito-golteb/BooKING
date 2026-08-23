// Privacy Policy Scroll Animations
class PrivacyPage {
    constructor() {
        this.init();
    }

    init() {
        this.updateCartCount();
        this.setupSearch();
        this.setupScrollAnimations();
    }

    updateCartCount() {
        try {
            let scopedKey = 'bookingCart';
            try {
                const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
                scopedKey = user.email ? `${user.email}_bookingCart` : `guest_bookingCart`;
            } catch (e) {
                scopedKey = 'guest_bookingCart';
            }
            const cart = JSON.parse(localStorage.getItem(scopedKey) || '[]');
            const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);
            
            const cartCountElements = document.querySelectorAll('.cart-count');
            cartCountElements.forEach(element => {
                element.textContent = count;
            });
        } catch (error) {
            console.error('Error updating cart count:', error);
        }
    }

    setupSearch() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                if (e.target.value.length >= 3) {
                    console.log(`Searching for: ${e.target.value}`);
                }
            });
        }
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        // Observe header
        const header = document.querySelector('.privacy-header');
        if (header) observer.observe(header);

        // Observe all policy sections
        const sections = document.querySelectorAll('.policy-section');
        sections.forEach((section, index) => {
            // Add staggered delay
            section.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(section);
        });

        // Observe footer
        const footer = document.querySelector('.footer');
        if (footer) observer.observe(footer);
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    new PrivacyPage();
});