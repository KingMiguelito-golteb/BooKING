document.addEventListener('DOMContentLoaded', function() {
    function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}
    // Toast function for wishlist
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

    // Enhanced toast function for cart with View Cart button
    function showCartToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
            font-family: inherit;
            max-width: 300px;
        `;
        toast.innerHTML = `
            <div style="display: flex; align-items: center; margin-bottom: 8px;">
                <span class="material-symbols-outlined" style="margin-right: 8px;">shopping_cart_checkout</span>
                <span style="flex: 1;">${message}</span>
            </div>
            <button id="viewCartBtn" style="
                background: white;
                color: #4CAF50;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                font-weight: 600;
                width: 100%;
                margin-top: 8px;
                transition: background-color 0.2s;
            ">View Cart</button>
        `;
        document.body.appendChild(toast);
        
        // Add click event to View Cart button
        document.getElementById('viewCartBtn').addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
        
        // Auto-remove toast after 5 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }, 5000);
    }

    // Wishlist Manager
class WishlistManager {
    constructor() {
        this.wishlistKey = 'bookingWishlist';
        this.cartKey = 'bookingCart';
        this.init();
    }

    getUserScopedKey(key) {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
            return user.email ? `${user.email}_${key}` : `guest_${key}`;
        } catch (error) {
            return `guest_${key}`;
        }
    }

    init() {
        this.loadWishlist();
        this.setupEventListeners();
        this.updateCartCount();
    }

   getWishlist() {
    const wishlist = localStorage.getItem(getUserScopedKey(this.wishlistKey));
    return wishlist ? JSON.parse(wishlist) : [];
}

  getCart() {
    const cart = localStorage.getItem(getUserScopedKey(this.cartKey));
    return cart ? JSON.parse(cart) : [];
}


    saveWishlist(wishlist) {
        localStorage.setItem(this.getUserScopedKey(this.wishlistKey), JSON.stringify(wishlist));
    }

        loadWishlist() {
            const wishlist = this.getWishlist();
            const wishlistGrid = document.getElementById('wishlistGrid');
            
            if (wishlist.length === 0) {
                wishlistGrid.innerHTML = this.getEmptyWishlistHTML();
                return;
            }

            wishlistGrid.innerHTML = '';
            
            wishlist.forEach(book => {
                const wishlistItem = this.createWishlistItem(book);
                wishlistGrid.appendChild(wishlistItem);
            });
        }

      createWishlistItem(book) {
    const item = document.createElement('div');
    item.className = 'wishlist-item';
    item.setAttribute('data-book-id', book.id);
    
    item.innerHTML = `
        <div class="book-cover">
            <img src="${book.image}" alt="${book.title}" class="book-image">
            <div class="book-overlay">
                <button class="add-to-cart-btn" data-book-id="${book.id}">
                    <span class="material-symbols-outlined">shopping_cart</span>
                    Add to Cart
                </button>
                <button class="remove-btn" data-book-id="${book.id}">
                    <span class="material-symbols-outlined">close</span>
                    Remove
                </button>
            </div>
        </div>
        <div class="book-info">
            <p class="book-title">${book.title}</p>
            <p class="book-author">By ${book.author}</p>
            <p class="book-price">₱${book.price.toFixed(2)}</p>
        </div>
    `;
    
    return item;
}

        getEmptyWishlistHTML() {
            return `
                <div class="empty-wishlist">
                    <span class="material-symbols-outlined">favorite</span>
                    <p>Your wishlist is empty</p>
                    <a href="shop.html" class="btn-primary">Discover Books</a>
                </div>
            `;
        }

        setupEventListeners() {
            // Add to Cart buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.add-to-cart-btn')) {
                    const button = e.target.closest('.add-to-cart-btn');
                    const bookId = button.getAttribute('data-book-id');
                    this.addToCart(bookId);
                }
                
                // Remove from wishlist buttons
                if (e.target.closest('.remove-btn')) {
                    const button = e.target.closest('.remove-btn');
                    const bookId = button.getAttribute('data-book-id');
                    this.removeFromWishlist(bookId);
                }
            });

            // Search functionality
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    if (e.target.value.length >= 3) {
                        this.filterWishlist(e.target.value);
                    } else {
                        this.loadWishlist();
                    }
                });
            }
        }

addToCart(bookId) {
    const wishlist = this.getWishlist();
    const book = wishlist.find(item => item.id == bookId);
    
    if (!book) {
        showToast('Book not found in wishlist!', 'error');
        return;
    }

    const cart = this.getCart();
    const existingItem = cart.find(item => item.id == bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...book,
            quantity: 1
        });
    }

    // FIX: Use scoped key here too
    localStorage.setItem(getUserScopedKey(this.cartKey), JSON.stringify(cart));
    this.updateCartCount();
    
    showCartToast(`${book.title} has been added to your cart!`);
}

        removeFromWishlist(bookId) {
    const book = this.getWishlist().find(item => item.id == bookId);
    
    if (book) {
        const itemToRemove = document.querySelector(`[data-book-id="${bookId}"]`);
        if (itemToRemove) {
            itemToRemove.classList.add('removing');
        }

        showToast(`Removing ${book.title} from wishlist...`, 'error');
        
        setTimeout(() => {
            const wishlist = this.getWishlist();
            const updatedWishlist = wishlist.filter(book => book.id != bookId);
            
            // FIX: Use scoped key
            localStorage.setItem(getUserScopedKey(this.wishlistKey), JSON.stringify(updatedWishlist));
            this.loadWishlist();
            
            if (updatedWishlist.length === 0) {
                setTimeout(() => {
                    showToast('Your wishlist is now empty', 'error');
                }, 100);
            }
        }, 500);
    }
}
        filterWishlist(searchTerm) {
            const wishlist = this.getWishlist();
            const filteredWishlist = wishlist.filter(book => 
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase())
            );

            const wishlistGrid = document.getElementById('wishlistGrid');
            
            if (filteredWishlist.length === 0) {
                wishlistGrid.innerHTML = `
                    <div class="empty-wishlist">
                        <span class="material-symbols-outlined">search</span>
                        <p>No books found matching "${searchTerm}"</p>
                        <button class="btn-primary" onclick="wishlistManager.clearSearch()">Clear Search</button>
                    </div>
                `;
                return;
            }

            wishlistGrid.innerHTML = '';
            filteredWishlist.forEach(book => {
                const wishlistItem = this.createWishlistItem(book);
                wishlistGrid.appendChild(wishlistItem);
            });
        }

        clearSearch() {
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.value = '';
            }
            this.loadWishlist();
        }

    updateCartCount() {
    const cart = this.getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}
    }

    const wishlistManager = new WishlistManager();

    window.wishlistManager = wishlistManager;
    window.clearSearch = () => wishlistManager.clearSearch();

    console.log('Wishlist page loaded successfully');
});