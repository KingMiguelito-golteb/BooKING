class TermsPage {
    constructor() {
        this.init();
    }

    init() {
        this.updateCartCount();
        this.setupSearch();
        this.setupSmoothScrolling();
        this.setupSectionInteractions();
        this.updateLastModifiedDate();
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

    setupSmoothScrolling() {
        // Smooth scrolling for anchor links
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
    }

    setupSectionInteractions() {
        const termSections = document.querySelectorAll('.term-section');
        
        // Add click handlers for expandable sections
        termSections.forEach(section => {
            section.addEventListener('click', function() {
                this.classList.toggle('section-expanded');
            });
        });

        // Add intersection observer for scroll animations
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                }
            });
        }, observerOptions);

        termSections.forEach(section => {
            observer.observe(section);
        });
    }

    updateLastModifiedDate() {
        const lastUpdatedElement = document.querySelector('.terms-date');
        if (lastUpdatedElement) {
            const currentDate = new Date();
            const formattedDate = currentDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            lastUpdatedElement.textContent = `Last updated: ${formattedDate}`;
        }
    }

    // Method to handle quick navigation between sections
    setupQuickNavigation() {
        const sections = document.querySelectorAll('.term-section');
        const navContainer = document.createElement('div');
        navContainer.className = 'quick-nav';
        
        sections.forEach(section => {
            const title = section.querySelector('.section-title').textContent;
            const navItem = document.createElement('a');
            navItem.href = `#${section.id}`;
            navItem.textContent = title;
            navItem.className = 'nav-item';
            navContainer.appendChild(navItem);
        });

    
    }
}


document.addEventListener('DOMContentLoaded', function() {
    new TermsPage();
});


document.addEventListener('DOMContentLoaded', function() {
    const printButton = document.createElement('button');
    printButton.textContent = 'Print Terms';
    printButton.className = 'print-btn';
    printButton.addEventListener('click', function() {
        window.print();
    });




    const contactLinks = document.querySelectorAll('.contact-link');
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const email = this.href.replace('mailto:', '');
            navigator.clipboard.writeText(email).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Email copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    });
});


const additionalStyles = `
    .term-section {
        transition: all 0.3s ease;
        cursor: pointer;
        border-left: 4px solid transparent;
    }
    
    .term-section:hover {
        border-left-color: var(--primary);
        background-color: rgba(59, 219, 227, 0.05);
    }
    
    .term-section.section-expanded {
        background-color: rgba(59, 219, 227, 0.1);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .section-visible {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .print-btn {
        background-color: var(--primary);
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: var(--border-radius);
        cursor: pointer;
        transition: background-color 0.2s;
    }
    
    .print-btn:hover {
        background-color: rgba(59, 219, 227, 0.8);
    }
    
    @media print {
        .navbar, .footer, .print-btn {
            display: none;
        }
        
        .term-section {
            break-inside: avoid;
            box-shadow: none;
            border: 1px solid #ddd;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);