function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#ff4444'};
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        font-family: inherit;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
    
    toast.innerHTML = `
        <i class="fas ${iconClass}" style="font-size: 16px;"></i>
        ${message}
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add order data management
class OrderManager {
    constructor() {
        this.orderKey = 'currentOrder';
        this.cartKey = 'bookingCart';
        this.checkoutItemsKey = 'checkoutItems';
        this.checkoutPaymentKey = 'checkoutPayment';
    }

    getUserScopedKey(key) {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
            return user.email ? `${user.email}_${key}` : `guest_${key}`;
        } catch (error) {
            return `guest_${key}`;
        }
    }

    getCurrentOrder() {
        const order = localStorage.getItem(this.orderKey);
        return order ? JSON.parse(order) : null;
    }

    getCheckoutItems() {
        const items = localStorage.getItem(this.getUserScopedKey(this.checkoutItemsKey));
        return items ? JSON.parse(items) : [];
    }

    getCheckoutPayment() {
        const payment = localStorage.getItem(this.getUserScopedKey(this.checkoutPaymentKey));
        return payment ? JSON.parse(payment) : null;
    }

    clearCart() {
        localStorage.removeItem(this.getUserScopedKey(this.cartKey));
        localStorage.removeItem(this.getUserScopedKey('selectedCartItems'));
        localStorage.removeItem(this.getUserScopedKey(this.checkoutItemsKey));
        localStorage.removeItem(this.getUserScopedKey(this.checkoutPaymentKey));
    }
    validatePaymentConsistency() {
    const checkoutItems = this.getCheckoutItems();
    
    if (checkoutItems.length === 0) {
        showToast('No items found for payment. Please restart checkout.', 'error');
        return false;
    }
    
    return true;
}
saveOrder(orderData) {
    localStorage.setItem(this.orderKey, JSON.stringify(orderData));
}
}

// Payment validation and auto-fill manager
class PaymentManager {
    constructor() {
        this.checkoutPayment = null;
        this.hasShownWarning = false;
    }

    init() {
        const orderManager = new OrderManager();
        this.checkoutPayment = orderManager.getCheckoutPayment();
        
        if (this.checkoutPayment) {
            this.autoFillPaymentForm();
            this.setupValidationListeners();
        }
    }

    autoFillPaymentForm() {
        if (!this.checkoutPayment) return;

        // Auto-fill the form with checkout data
        if (this.checkoutPayment.cardNumber) {
            document.getElementById('card-number').value = this.checkoutPayment.cardNumber;
        }
        if (this.checkoutPayment.expiry) {
            document.getElementById('expiration-date').value = this.checkoutPayment.expiry;
        }
        if (this.checkoutPayment.nameOnCard) {
            document.getElementById('name-on-card').value = this.checkoutPayment.nameOnCard;
        }
   
        showToast('Payment information auto-filled from checkout! Please enter your CVV for security.', 'success');


    }

    setupValidationListeners() {
        const cardNumberInput = document.getElementById('card-number');
        const nameInput = document.getElementById('name-on-card');
        const expiryInput = document.getElementById('expiration-date');

        if (cardNumberInput) {
            cardNumberInput.addEventListener('blur', () => this.validateField('cardNumber', cardNumberInput.value));
        }
        if (nameInput) {
            nameInput.addEventListener('blur', () => this.validateField('nameOnCard', nameInput.value));
        }
        if (expiryInput) {
            expiryInput.addEventListener('blur', () => this.validateField('expiry', expiryInput.value));
        }
    }

    validateField(fieldName, currentValue) {
        if (!this.checkoutPayment || !this.checkoutPayment[fieldName]) return;

        const checkoutValue = this.checkoutPayment[fieldName];
        
        // Normalize values for comparison
        const normalizedCurrent = currentValue.replace(/\s/g, '').toLowerCase();
        const normalizedCheckout = checkoutValue.replace(/\s/g, '').toLowerCase();

        if (normalizedCurrent !== normalizedCheckout) {
            this.showDifferenceWarning(fieldName, checkoutValue, currentValue);
        }
    }

showDifferenceWarning(fieldName, originalValue, newValue) {
    if (this.hasShownWarning) return;

    const fieldLabels = {
        'cardNumber': 'Card Number',
        'nameOnCard': 'Name on Card', 
        'expiry': 'Expiration Date'
    };

    document.getElementById('diffFieldName').textContent = fieldLabels[fieldName] || fieldName;
    document.getElementById('diffOriginalValue').textContent = originalValue;
    document.getElementById('diffCurrentValue').textContent = newValue;

    this.pendingFieldChange = fieldName;

    const differenceModal = new bootstrap.Modal(document.getElementById('differenceModal'));
    differenceModal.show();

    this.hasShownWarning = true;

    document.getElementById('confirmProceed').onclick = () => {
        differenceModal.hide();
        this.hasShownWarning = false;
        showToast('Changes confirmed. You may continue.', 'success');
    };

    document.getElementById('differenceModal').addEventListener('hidden.bs.modal', () => {
        this.hasShownWarning = false;
        
        if (this.pendingFieldChange === 'cardNumber') {
            document.getElementById('card-number').value = originalValue;
        } else if (this.pendingFieldChange === 'nameOnCard') {
            document.getElementById('name-on-card').value = originalValue;
        } else if (this.pendingFieldChange === 'expiry') {
            document.getElementById('expiration-date').value = originalValue;
        }
    });
}

    validateAllFields() {
        const currentData = this.getCurrentPaymentData();
        let hasDifferences = false;

        for (const [field, currentValue] of Object.entries(currentData)) {
            if (this.checkoutPayment && this.checkoutPayment[field]) {
                const normalizedCurrent = currentValue.replace(/\s/g, '').toLowerCase();
                const normalizedCheckout = this.checkoutPayment[field].replace(/\s/g, '').toLowerCase();
                
                if (normalizedCurrent !== normalizedCheckout) {
                    hasDifferences = true;
                    break;
                }
            }
        }

        return hasDifferences;
    }

    getCurrentPaymentData() {
        return {
            cardNumber: document.getElementById('card-number').value,
            expiry: document.getElementById('expiration-date').value,
            nameOnCard: document.getElementById('name-on-card').value
        };
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const orderManager = new OrderManager();
    const paymentManager = new PaymentManager();
    
 class CartManager {
    constructor() {
        this.cartKey = 'bookingCart';
    }

    getUserScopedKey(key) {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
            return user.email ? `${user.email}_${key}` : `guest_${key}`;
        } catch (error) {
            return `guest_${key}`;
        }
    }

    getCart() {
        const cart = localStorage.getItem(this.getUserScopedKey(this.cartKey));
        return cart ? JSON.parse(cart) : [];
    }

    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    }

    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        const count = this.getCartCount();
        
        cartCountElements.forEach(element => {
            element.textContent = count;
        });
    }
}
    const cartManager = new CartManager();
    cartManager.updateCartCount();

    // Initialize payment manager (auto-fill + validation)
    paymentManager.init();

    // Validate payment consistency on page load
    if (!orderManager.validatePaymentConsistency()) {
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 2000);
    }

    const cardNumberInput = document.getElementById('card-number');
    const expirationInput = document.getElementById('expiration-date');
    const cvvInput = document.getElementById('cvv');

    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ');
            if (formattedValue) {
                e.target.value = formattedValue;
            }
        });
    }

    if (expirationInput) {
        expirationInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            if (value.length >= 2) {
                e.target.value = value.slice(0, 2) + ' / ' + value.slice(2, 4);
            }
        });
    }

    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/gi, '');
        });
    }

    console.log('Payment page loaded successfully');
});

function processPayment() {
    const orderManager = new OrderManager();
    const paymentManager = new PaymentManager();
    
    // Validate payment consistency
    if (!orderManager.validatePaymentConsistency()) {
        return;
    }

    const cardNumber = document.getElementById('card-number').value;
    const expiration = document.getElementById('expiration-date').value;
    const cvv = document.getElementById('cvv').value;
    const nameOnCard = document.getElementById('name-on-card').value;

    if (!cardNumber || !expiration || !cvv || !nameOnCard) {
        showToast('Please fill in all required payment fields.', 'error');
        return;
    }

    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (cleanCardNumber.length !== 16) {
        showToast('Please enter a valid 16-digit card number.', 'error');
        return;
    }

    if (cvv.length !== 3) {
        showToast('Please enter a valid 3-digit CVV.', 'error');
        return;
    }

    // Check for differences from checkout data
    const hasDifferences = paymentManager.validateAllFields();
    if (hasDifferences) {
        const proceed = confirm('⚠️ Payment information differs from checkout. Are you sure you want to proceed with these changes?');
        if (!proceed) {
            return;
        }
    }

    // Create order data
    const checkoutItems = orderManager.getCheckoutItems();
    const subtotal = checkoutItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 50.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const orderData = {
        orderNumber: 'BK' + Date.now(),
        orderDate: new Date().toISOString(),
        items: checkoutItems,
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        total: total,
        paymentMethod: {
            type: 'credit_card',
            lastFour: cleanCardNumber.slice(-4),
            nameOnCard: nameOnCard
        },
        shippingInfo: JSON.parse(localStorage.getItem(getUserScopedKey('bookingShippingInfo')) || '{}')
    };

    // Save order data
    orderManager.saveOrder(orderData);

    const saveCard = document.getElementById('save-card').checked;
    if (saveCard) {
        const paymentMethod = {
            type: 'credit_card',
            lastFour: cleanCardNumber.slice(-4),
            saved: true
        };
        localStorage.setItem('bookingSavedPayment', JSON.stringify(paymentMethod));
        showToast('Payment method saved for future purchases!', 'success');
    }

    showToast('Payment processed successfully!', 'success');
    
    setTimeout(() => {
        // Clear cart and redirect to confirmation
        orderManager.clearCart();
        window.location.href = 'order-confirmation.html';
    }, 1500);
}

window.showToast = showToast;