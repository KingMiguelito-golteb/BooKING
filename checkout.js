class CheckoutManager {
    constructor() {
        this.cartKey = 'bookingCart';
        this.selectedItemsKey = 'selectedCartItems';
        this.checkoutItemsKey = 'checkoutItems';
        this.shippingCost = 50.00; 
        this.taxRate = 0.08; 
        this.init();
    }

    init() {
        this.loadOrderSummary();
        this.setupEventListeners();
        this.updateCartCount();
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

   getSelectedItems() {
    const selectedItems = localStorage.getItem(this.getUserScopedKey(this.selectedItemsKey));
    return selectedItems ? JSON.parse(selectedItems) : [];
}

 getCheckoutItems() {
    const checkoutItems = localStorage.getItem(this.getUserScopedKey(this.checkoutItemsKey));
    if (checkoutItems) {
        return JSON.parse(checkoutItems);
    }
    
    const selectedItems = this.getSelectedItems();
    const cart = this.getCart();
    return cart.filter(item => selectedItems.includes(item.id));
}

    showToast(message, type = 'success') {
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
        `;
        toast.innerHTML = `
            <span class="material-symbols-outlined" style="vertical-align: middle; margin-right: 8px;">
                ${type === 'success' ? 'check_circle' : 'error'}
            </span>
            ${message}
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    loadOrderSummary() {
        const checkoutItems = this.getCheckoutItems();
        const orderItemsContainer = document.getElementById('orderItems');
        
        if (checkoutItems.length === 0) {
            orderItemsContainer.innerHTML = `
                <div class="empty-cart" style="text-align: center; padding: 2rem; color: #666;">
                    <span class="material-symbols-outlined" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;">shopping_cart</span>
                    <p style="margin-bottom: 1rem; font-size: 1.1rem;">No items selected for checkout</p>
                    <a href="cart.html" class="continue-shopping" style="display: inline-block; background: var(--primary); color: white; padding: 0.75rem 1.5rem; border-radius: 9999px; text-decoration: none; font-weight: 500;">
                        Return to Cart
                    </a>
                </div>
            `;
            this.updateTotals(0, 0, 0);
            
            // Disable place order button
            const placeOrderBtn = document.getElementById('placeOrderBtn');
            if (placeOrderBtn) {
                placeOrderBtn.disabled = true;
                placeOrderBtn.style.opacity = '0.6';
                placeOrderBtn.style.cursor = 'not-allowed';
                placeOrderBtn.textContent = 'No Items Selected';
            }
            return;
        }

        let subtotal = 0;
        orderItemsContainer.innerHTML = '';

        checkoutItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="order-item-image">
                <div class="order-item-details">
                    <p class="order-item-title">${item.title}</p>
                    <p class="order-item-author">By ${item.author}</p>
                    <p class="order-item-quantity">Quantity: ${item.quantity}</p>
                </div>
                <p class="order-item-price">₱${itemTotal.toFixed(2)}</p>
            `;
            orderItemsContainer.appendChild(orderItem);
        });

        // Add selected items count
        const selectedCount = document.createElement('div');
        selectedCount.className = 'selected-count';
        selectedCount.innerHTML = `
            <p style="font-size: 0.875rem; color: #666; text-align: center; margin-top: 1rem; padding: 0.5rem; background: rgba(80, 201, 206, 0.1); border-radius: 0.375rem;">
                ${checkoutItems.length} item${checkoutItems.length !== 1 ? 's' : ''} selected for checkout
            </p>
        `;
        orderItemsContainer.appendChild(selectedCount);

        this.updateTotals(subtotal);
        
        // Enable place order button
        const placeOrderBtn = document.getElementById('placeOrderBtn');
        if (placeOrderBtn) {
            placeOrderBtn.disabled = false;
            placeOrderBtn.style.opacity = '1';
            placeOrderBtn.style.cursor = 'pointer';
            placeOrderBtn.textContent = 'Continue to Payment';
        }
    }

    updateTotals(subtotal) {
        const shipping = subtotal > 0 ? this.shippingCost : 0;
        const tax = subtotal * this.taxRate;
        const total = subtotal + shipping + tax;

        document.getElementById('subtotal').textContent = `₱${subtotal.toFixed(2)}`;
        document.getElementById('shipping').textContent = `₱${shipping.toFixed(2)}`;
        document.getElementById('tax').textContent = `₱${tax.toFixed(2)}`;
        document.getElementById('total').textContent = `₱${total.toFixed(2)}`;
    }

    setupEventListeners() {
        const shippingForm = document.getElementById('shippingForm');
        if (shippingForm) {
            shippingForm.addEventListener('submit', (e) => e.preventDefault());
        }

        const placeOrderBtn = document.getElementById('placeOrderBtn');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', this.placeOrder.bind(this));
        }

        this.setupInputFormatting();
    }

    setupInputFormatting() {
        const cardNumberInput = document.getElementById('card-number');
        const cvvInput = document.getElementById('cvv');

        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ');
                if (formattedValue) {
                    e.target.value = formattedValue;
                }
            });

            cardNumberInput.addEventListener('keydown', function(e) {
                if (e.target.value.replace(/\s/g, '').length >= 16 && e.key !== 'Backspace' && e.key !== 'Delete') {
                    e.preventDefault();
                }
            });
        }

        if (cvvInput) {
            cvvInput.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/[^0-9]/gi, '');
            });

            cvvInput.addEventListener('keydown', function(e) {
                if (e.target.value.length >= 3 && e.key !== 'Backspace' && e.key !== 'Delete') {
                    e.preventDefault();
                }
            });
        }
    }

    getShippingInfo() {
        return {
            fullName: document.getElementById('full-name').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zip: document.getElementById('zip').value
        };
    }

 saveShippingInfo() {
    const shippingInfo = this.getShippingInfo();
    localStorage.setItem(this.getUserScopedKey('bookingShippingInfo'), JSON.stringify(shippingInfo)); // ✅ FIXED
}
updateCartCount() {
    const cart = this.getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

    validateForms() {
        const shippingForm = document.getElementById('shippingForm');
        if (!shippingForm.checkValidity()) {
            this.showToast('Please fill out all required shipping information.', 'error');
            shippingForm.reportValidity();
            return false;
        }

        const paymentForm = document.getElementById('paymentForm');
        if (!paymentForm.checkValidity()) {
            this.showToast('Please fill in all required payment information.', 'error');
            paymentForm.reportValidity();
            return false;
        }

        return true;
    }

placeOrder() {
    const checkoutItems = this.getCheckoutItems();
    if (checkoutItems.length === 0) {
        this.showToast('No items selected for checkout. Please return to cart and select items.', 'error');
        return;
    }

    if (!this.validateForms()) {
        return;
    }

    this.savePaymentInfo();

    this.saveShippingInfo();

    const orderData = {
        items: checkoutItems,
        subtotal: checkoutItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('currentOrder', JSON.stringify(orderData));

    this.showToast('Order processed! Redirecting to payment...', 'success');
    
    setTimeout(() => {
        window.location.href = 'payment.html';
    }, 1500);
}

savePaymentInfo() {
    const paymentInfo = {
        cardNumber: document.getElementById('card-number').value,
        expiry: document.getElementById('expiry').value,
        cvv: document.getElementById('cvv').value,
        nameOnCard: document.getElementById('name-on-card').value
    };
    localStorage.setItem(this.getUserScopedKey('checkoutPayment'), JSON.stringify(paymentInfo)); // ✅ FIXED
}
}

document.addEventListener('DOMContentLoaded', function() {
    new CheckoutManager();
});