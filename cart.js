// Cart data
function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}

let cartItems = JSON.parse(localStorage.getItem(getUserScopedKey('bookingCart'))) || [];
let selectedItems = JSON.parse(localStorage.getItem(getUserScopedKey('selectedCartItems'))) || [];

const cartItemsList = document.querySelector('.cart-items-list');
const subtotalElement = document.getElementById('subtotal');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const cartCountElement = document.querySelector('.cart-count');
const checkoutBtn = document.getElementById('checkoutBtn');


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

function formatPrice(price) {
    return `₱${price.toFixed(2)}`;
}

function handleCartItemClick(itemId, event) {
    if (event.target.closest('.cart-item-controls') || 
        event.target.closest('.quantity-controls') || 
        event.target.closest('.quantity-btn') || 
        event.target.closest('.delete-btn')) {
        return;
    }
    
    const checkbox = document.querySelector(`.item-checkbox[data-item-id="${itemId}"]`);
    if (checkbox) {
        const newCheckedState = !checkbox.checked;
        checkbox.checked = newCheckedState;
        toggleItemSelection(itemId, newCheckedState);
    }
}

function toggleItemSelection(itemId, isChecked) {
    if (isChecked) {
        if (!selectedItems.includes(itemId)) {
            selectedItems.push(itemId);
        }
    } else {
        selectedItems = selectedItems.filter(id => id !== itemId);
    }
    
    localStorage.setItem(getUserScopedKey('selectedCartItems'), JSON.stringify(selectedItems));
    
    const cartItemElement = document.querySelector(`.cart-item .item-checkbox[data-item-id="${itemId}"]`)?.closest('.cart-item');
    if (cartItemElement) {
        if (isChecked) {
            cartItemElement.classList.add('selected');
        } else {
            cartItemElement.classList.remove('selected');
        }
    }
    
    updateTotals();
    updateCheckoutButton();
    
    updateSelectAllCheckbox();
    
    showToast(isChecked ? 'Item added to selection' : 'Item removed from selection', 'success');
}

function toggleSelectAll(isChecked) {
    if (isChecked) {
        selectedItems = cartItems.map(item => item.id);
    } else {
        selectedItems = [];
    }
    
    localStorage.setItem(getUserScopedKey('selectedCartItems'), JSON.stringify(selectedItems));
    renderCartItems();
    updateTotals();
    updateCheckoutButton();
    
    showToast(isChecked ? 'All items selected' : 'All items deselected', 'success');
}

// Add this helper function
function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.querySelector('.select-all-checkbox');
    if (selectAllCheckbox) {
        const allSelected = cartItems.length > 0 && selectedItems.length === cartItems.length;
        selectAllCheckbox.checked = allSelected;
        
        // Update the select all text
        const selectAllContainer = document.querySelector('.select-all-container');
        if (selectAllContainer) {
            selectAllContainer.querySelector('label').innerHTML = `
                <input type="checkbox" class="select-all-checkbox" ${allSelected ? 'checked' : ''} onchange="toggleSelectAll(this.checked)">
                Select All (${selectedItems.length}/${cartItems.length} items selected)
            `;
        }
    }
}

// Calculate totals based on selected items only
function calculateTotals() {
    const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.id));
    const subtotal = selectedCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = selectedCartItems.length > 0 ? 50.00 : 0; // Only charge shipping if items are selected
    const tax = subtotal * 0.08; 
    const total = subtotal + shipping + tax;
    
    return { subtotal, shipping, tax, total };
}

// Update cart totals display
function updateTotals() {
    const { subtotal, tax, total } = calculateTotals();
    
    subtotalElement.textContent = formatPrice(subtotal);
    taxElement.textContent = formatPrice(tax);
    totalElement.textContent = formatPrice(total);
}

// Update checkout button state
function updateCheckoutButton() {
    if (selectedItems.length === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.cursor = 'not-allowed';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    }
}

// Update cart count
function updateCartCount() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
localStorage.setItem(getUserScopedKey('bookingCart'), JSON.stringify(cartItems));
}

function updateQuantity(itemId, change) {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
        if (change === -1 && item.quantity === 1) {
            return; 
        }
        
        item.quantity += change;
        if (item.quantity < 1) {
            item.quantity = 1;
        }
        
        const quantityDisplay = document.querySelector(`.cart-item:nth-child(${cartItems.indexOf(item) + 1}) .quantity-display`);
        if (quantityDisplay) {
            quantityDisplay.classList.add('updating');
            setTimeout(() => {
                quantityDisplay.classList.remove('updating');
            }, 300);
        }
        
        renderCartItems();
        updateTotals();
        updateCartCount();
        
        if (change > 0) {
            showToast(`Increased ${item.title} quantity`, 'success');
        } else {
            showToast(`Decreased ${item.title} quantity`, 'success');
        }
    }
}

// Remove item from cart
function removeItem(itemId) {
    const item = cartItems.find(item => item.id === itemId);
    const itemElement = document.querySelector(`.cart-item:nth-child(${cartItems.indexOf(item) + 1})`);
    
    if (itemElement) {
        itemElement.classList.add('removing');
    }
    
    setTimeout(() => {
        cartItems = cartItems.filter(item => item.id !== itemId);
        selectedItems = selectedItems.filter(id => id !== itemId);
        
localStorage.setItem(getUserScopedKey('selectedCartItems'), JSON.stringify(selectedItems));
        renderCartItems();
        updateTotals();
        updateCartCount();
        updateCheckoutButton();
        
        if (item) {
            showToast(`Removed ${item.title} from cart`, 'error');
        }
    }, 500);
}

function renderCartItems() {
    cartItemsList.innerHTML = '';
    
    if (cartItems.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-cart">
                <span class="material-symbols-outlined" style="font-size: 4rem; color: #ddd; margin-bottom: 1rem;">shopping_cart</span>
                <h3 style="color: #666; margin-bottom: 1rem;">Your cart is empty</h3>
                <p style="color: #888; margin-bottom: 2rem;">Add some books to get started!</p>
                <a href="shop.html" class="checkout-btn" style="display: inline-block; width: auto; padding: 12px 24px;">
                    Continue Shopping
                </a>
            </div>
        `;
        return;
    }
    
    // Add "Select All" option
    const allSelected = cartItems.length > 0 && selectedItems.length === cartItems.length;
    cartItemsList.innerHTML = `
        <div class="select-all-container" style="display: flex; align-items: center; margin-bottom: 1rem; padding: 0.5rem; background: rgba(80, 201, 206, 0.1); border-radius: var(--border-radius);">
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; font-weight: 500;">
                <input type="checkbox" class="select-all-checkbox" ${allSelected ? 'checked' : ''} onchange="toggleSelectAll(this.checked)">
                Select All (${selectedItems.length}/${cartItems.length} items selected)
            </label>
        </div>
    `;
    
    cartItems.forEach((item, index) => {
        const isSelected = selectedItems.includes(item.id);
        const cartItemElement = document.createElement('div');
        cartItemElement.className = `cart-item ${isSelected ? 'selected' : ''}`;
        cartItemElement.style.animationDelay = `${1.0 + (index * 0.1)}s`;
        cartItemElement.onclick = (e) => handleCartItemClick(item.id, e);
        
        cartItemElement.innerHTML = `
            <div class="cart-item-checkbox">
                <input type="checkbox" class="item-checkbox" data-item-id="${item.id}" 
                    ${isSelected ? 'checked' : ''}>
            </div>
            <div class="cart-item-content">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.title}</h3>
                    <p class="cart-item-author">By ${item.author}</p>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" ${item.quantity === 1 ? 'disabled' : ''}>-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="delete-btn" onclick="removeItem(${item.id})">
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                </div>
            </div>
        `;
        cartItemsList.appendChild(cartItemElement);
    });
}
function prepareCheckout() {
    const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.id));
    
    if (selectedCartItems.length === 0) {
        showToast('Please select at least one item to checkout', 'error');
        return false;
    }
    
localStorage.setItem(getUserScopedKey('checkoutItems'), JSON.stringify(selectedCartItems));
localStorage.setItem(getUserScopedKey('selectedCartItems'), JSON.stringify(selectedItems));
    
    return true;
}

checkoutBtn.addEventListener('click', function(e) {
    if (!prepareCheckout()) {
        e.preventDefault();
        return;
    }
});

document.addEventListener('DOMContentLoaded', function() {
    renderCartItems();
    updateTotals();
    updateCartCount();
    updateCheckoutButton();
});

window.updateQuantity = updateQuantity;
window.removeItem = removeItem;
window.toggleItemSelection = toggleItemSelection;
window.toggleSelectAll = toggleSelectAll;