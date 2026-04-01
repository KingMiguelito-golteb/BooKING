document.addEventListener('DOMContentLoaded', function() {
    class OrderConfirmationManager {
        constructor() {
            this.orderKey = 'currentOrder';
            this.init();
        }

        init() {
            this.displayOrderDetails();
            this.setupEventListeners();
            this.updateCartCount();
            this.saveOrderToHistory(); // ADD THIS LINE
        }

        getOrderData() {
            const order = localStorage.getItem(this.orderKey);
            return order ? JSON.parse(order) : null;
        }

        // ADD THIS NEW METHOD
       saveOrderToHistory() {
    const orderData = this.getOrderData();
    if (!orderData) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
    const userEmail = currentUser.email;
    
    if (userEmail) {
        const ordersKey = `bookingOrders_${userEmail}`;
        const existingOrders = JSON.parse(localStorage.getItem(ordersKey) || '[]');
        
        existingOrders.unshift({
            ...orderData,
            id: Date.now(),
            status: 'completed'
        });
        
        const updatedOrders = existingOrders.slice(0, 50);
        localStorage.setItem(ordersKey, JSON.stringify(updatedOrders));
    } else {
        const guestOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
        guestOrders.unshift(orderData);
        localStorage.setItem('guestOrders', JSON.stringify(guestOrders));
    }
}

        displayOrderDetails() {
            const orderData = this.getOrderData();
            
            if (!orderData) {
                this.displaySampleOrder();
                showToast('No order data found. Displaying sample information.', 'error');
                return;
            }

            document.getElementById('orderNumber').textContent = orderData.orderNumber;
            document.getElementById('orderDate').textContent = new Date(orderData.orderDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('orderTotal').textContent = `₱${orderData.total.toFixed(2)}`;

            this.displayOrderItems(orderData.items);
        }

        displayOrderItems(items) {
            const itemsContainer = document.getElementById('orderItems');
            
            if (!items || items.length === 0) {
                itemsContainer.innerHTML = `
                    <div class="order-item">
                        <p>No items found in order</p>
                    </div>
                `;
                return;
            }

            itemsContainer.innerHTML = items.map(item => `
                <div class="order-item">
                    <div class="item-image" style="background-image: url('${item.image}')"></div>
                    <div class="item-details">
                        <p class="item-title">${item.title}</p>
                        <p class="item-author">by ${item.author}</p>
                        <p class="item-quantity">Quantity: ${item.quantity}</p>
                    </div>
                    <p class="item-price">₱${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            `).join('');
        }

        displaySampleOrder() {
            document.getElementById('orderNumber').textContent = '#123456789';
            document.getElementById('orderDate').textContent = new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('orderTotal').textContent = '₱0.00';
            this.displaySampleItems();
        }

        displaySampleItems() {
            const itemsContainer = document.getElementById('orderItems');
            itemsContainer.innerHTML = `
                <div class="order-item">
                    <div class="item-image" style="background-image: url('Assets/book1.png')"></div>
                    <div class="item-details">
                        <p class="item-title">Sample Book Title</p>
                        <p class="item-author">by Sample Author</p>
                        <p class="item-quantity">Quantity: 1</p>
                    </div>
                    <p class="item-price">₱0.00</p>
                </div>
            `;
        }

        setupEventListeners() {
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const searchTerm = e.target.value.toLowerCase();
                    if (searchTerm.length >= 3) {
                        console.log(`Searching for: ${searchTerm}`);
                    }
                });
            }
        }

      updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = '0';
    });
    
    // Clear scoped cart data
    function getUserScopedKey(key) {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
            return user.email ? `${user.email}_${key}` : `guest_${key}`;
        } catch (error) {
            return `guest_${key}`;
        }
    }
    
    localStorage.removeItem(getUserScopedKey('bookingCart'));
    localStorage.removeItem(getUserScopedKey('selectedCartItems'));
    localStorage.removeItem(getUserScopedKey('checkoutItems'));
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

    new OrderConfirmationManager();
});