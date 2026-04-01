class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactForm();
        this.updateCartCount();
        this.setupSearch();
        this.setupInteractiveElements();
    }

    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(e);
            });
        }
    }

    handleFormSubmit(e) {
        const form = e.target;
        const submitBtn = form.querySelector('.submit-btn');
        
 
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
 
        if (!name || !email || !subject || !message) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

    
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

 
        setTimeout(() => {
        
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

      
            this.showMessage('Thank you for your message! We will get back to you soon.', 'success');
      
            form.reset();
        }, 2000);
    }

    showMessage(message, type) {
   
        const existingMessage = document.querySelector('.success-message, .error-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
        messageDiv.style.cssText = `
            background: ${type === 'success' ? '#4CAF50' : '#ff4444'};
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            text-align: center;
            font-weight: 600;
        `;
        messageDiv.textContent = message;

        const contactHeader = document.querySelector('.contact-header');
        contactHeader.parentNode.insertBefore(messageDiv, contactHeader.nextSibling);

        if (type === 'success') {
            setTimeout(() => {
                messageDiv.style.opacity = '0';
                messageDiv.style.transform = 'translateY(-20px)';
                setTimeout(() => messageDiv.remove(), 300);
            }, 5000);
        }
    }

    updateCartCount() {
        try {
            const cart = JSON.parse(localStorage.getItem('bookingCart') || '[]');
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

    setupInteractiveElements() {
        // Add focus animations to form inputs
        const formInputs = document.querySelectorAll('.form-input, .form-textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });


        const contactItems = document.querySelectorAll('.contact-info p');
        contactItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateX(10px)';
                this.style.color = 'var(--primary)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateX(0)';
                this.style.color = '';
            });
        });
    }
}
function initFooter() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    new ContactPage();
});


document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    initFooter();
});