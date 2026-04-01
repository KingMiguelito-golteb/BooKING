function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}

console.log('Current user:', getCurrentUser());

function debugCheck() {
    console.log('=== DEBUG CHECK ===');
    console.log('allProducts exists:', typeof allProducts !== 'undefined');
    console.log('allProducts length:', allProducts ? Object.keys(allProducts).length : 'N/A');
    
    const user = getCurrentUser();
    console.log('Current user:', user);
    
    const params = getUrlParams();
    console.log('URL params:', params);
    
    console.log('Reviews section exists:', !!document.querySelector('.reviews-section'));
    console.log('=== END DEBUG ===');
}

setTimeout(debugCheck, 1000);

function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        id: parseInt(params.get('id')),
        type: params.get('type')
    };
}

function loadProduct() {
    const { id, type } = getUrlParams();
    
    if (!id || !allProducts[id]) {
        window.location.href = 'shop.html';
        return;
    }
    
    const product = allProducts[id];
    displayProduct(product);
    updatePageTitle(product.title);
}

function displayProduct(product) {
    document.querySelector('.product-title').textContent = product.title;
    document.querySelector('.product-author').textContent = `by ${product.author}`;
    document.querySelector('.product-price').textContent = `₱${product.price.toFixed(2)}`;
    document.querySelector('.product-description').textContent = product.description;
    
    const productImage = document.querySelector('.product-image img');
    if (productImage) {
        productImage.src = product.image;
        productImage.alt = product.title;
    }
    
    updateBreadcrumb(product);
    
    const detailsGrid = document.querySelector('.details-grid');
    if (detailsGrid) {
        detailsGrid.innerHTML = `
            <span class="details-label">Genre</span> <span>${product.genre}</span>
            <span class="details-label">Author</span> <span>${product.author}</span>
            <span class="details-label">Publisher</span> <span>${product.publisher}</span>
            <span class="details-label">Publication Date</span> <span>${product.publicationDate}</span>
            <span class="details-label">Language</span> <span>${product.language}</span>
            <span class="details-label">Pages</span> <span>${product.pages}</span>
        `;
    }
    
    updateReviews(product);
}

function updateBreadcrumb(product) {
    const breadcrumb = document.querySelector('.breadcrumb');
    
    const typeMapping = {
        'new-arrival': 'New Arrival',
        'bestseller': 'Bestseller',
        'fiction': 'Fiction',
        'mystery': 'Mystery', 
        'thriller': 'Thriller',
        'sci-fi': 'Science Fiction',
        'romance': 'Romance',
        'fantasy': 'Fantasy',
        'historical-fiction': 'Historical Fiction',
        'adventure': 'Adventure',
        'contemporary': 'Contemporary'
    };
    
    const typeDisplayName = typeMapping[product.type] || 'Books';
    
    breadcrumb.innerHTML = `
        <span>Books</span> / 
        <span>${typeDisplayName}</span> / 
        <span>${product.genre}</span>
    `;
}

function updatePageTitle(title) {
    document.title = `${title} | BooKING`;
}

class CartManager {
    constructor() {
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
        if (!this.getCart()) {
            this.saveCart([]);
        }
        this.updateCartCount();
    }

    getCart() {
        const cart = localStorage.getItem(this.getUserScopedKey(this.cartKey));
        return cart ? JSON.parse(cart) : [];
    }

    saveCart(cart) {
        localStorage.setItem(this.getUserScopedKey(this.cartKey), JSON.stringify(cart));
    }

    addToCart(product) {
        const cart = this.getCart();
        const existingItemIndex = cart.findIndex(item => item.id === product.id);
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart(cart);
        this.updateCartCount();
        return cart;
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

function setupAddToCart() {
    const addToCartBtn = document.querySelector('.btn-primary');
    if (addToCartBtn) {
        const freshBtn = addToCartBtn.cloneNode(true);
        addToCartBtn.parentNode.replaceChild(freshBtn, addToCartBtn);
        
        freshBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const { id } = getUrlParams();
            const product = allProducts[id];
            
            if (product) {
                cartManager.addToCart(product);
                showCartToast(`${product.title} has been added to your cart!`);
            }
        });
    }
}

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
    
    document.getElementById('viewCartBtn').addEventListener('click', function() {
        window.location.href = 'cart.html';
    });
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 5000);
}

function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            if (this.value.length >= 3) {
                console.log(`Searching for: ${this.value}`);
            }
        });
    }
}

class WishlistManagerProduct {
    constructor() {
        this.wishlistKey = 'bookingWishlist';
    }

    getUserScopedKey(key) {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
            return user.email ? `${user.email}_${key}` : `guest_${key}`;
        } catch (error) {
            return `guest_${key}`;
        }
    }

    getWishlist() {
        const wishlist = localStorage.getItem(this.getUserScopedKey(this.wishlistKey));
        return wishlist ? JSON.parse(wishlist) : [];
    }

    saveWishlist(wishlist) {
        localStorage.setItem(this.getUserScopedKey(this.wishlistKey), JSON.stringify(wishlist));
    }

    addToWishlist(product) {
        const wishlist = this.getWishlist();
        const existingItem = wishlist.find(item => item.id === product.id);
        
        if (!existingItem) {
            wishlist.push({
                id: product.id,
                title: product.title,
                author: product.author,
                price: product.price,
                image: product.image,  // Make sure this is 'image' not 'cover'
                genre: product.genre
            });
            
            this.saveWishlist(wishlist);
            console.log('Added to wishlist:', product.title);
            return true;
        }
        console.log('Already in wishlist:', product.title);
        return false;
    }

    removeFromWishlist(productId) {
        const wishlist = this.getWishlist();
        const updatedWishlist = wishlist.filter(item => item.id !== productId);
        this.saveWishlist(updatedWishlist);
        console.log('Removed from wishlist:', productId);
    }

    isInWishlist(productId) {
        const wishlist = this.getWishlist();
        return wishlist.some(item => item.id === productId);
    }
}

const wishlistManagerProduct = new WishlistManagerProduct();

function showToast(message, type = 'success') {
    const existingToasts = document.querySelectorAll('.custom-toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = 'custom-toast';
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
    
    toast.innerHTML = `
        <span class="material-symbols-outlined" style="font-size: 18px;">
            ${type === 'success' ? 'check_circle' : 'error'}
        </span>
        ${message}
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 3000);
}

const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(toastStyles);

function debugWishlist() {
    const wishlist = wishlistManagerProduct.getWishlist();
    console.log('=== WISHLIST DEBUG ===');
    console.log('Wishlist contents:', wishlist);
    console.log('Wishlist length:', wishlist ? wishlist.length : 0);
    
    const { id } = getUrlParams();
    const product = allProducts[id];
    if (product) {
        console.log('Current product:', product.title);
        console.log('Is in wishlist:', wishlistManagerProduct.isInWishlist(product.id));
    }
    console.log('=== END DEBUG ===');
}

function updateWishlistButtonState() {
    const { id } = getUrlParams();
    const product = allProducts[id];
    const wishlistBtn = document.querySelector('.btn-secondary');
    
    if (product && wishlistBtn) {
        const isInWishlist = wishlistManagerProduct.isInWishlist(product.id);
        
        if (isInWishlist) {
            wishlistBtn.innerHTML = '<span class="material-symbols-outlined">favorite</span> In Wishlist';
            wishlistBtn.classList.add('in-wishlist');
        } else {
            wishlistBtn.innerHTML = '<span class="material-symbols-outlined">favorite_border</span> Add to Wishlist';
            wishlistBtn.classList.remove('in-wishlist');
        }
    }
}

function setupWishlist() {
    const wishlistBtn = document.querySelector('.btn-secondary');
    if (wishlistBtn) {
        // Remove old event listener by cloning
        const newWishlistBtn = wishlistBtn.cloneNode(true);
        wishlistBtn.parentNode.replaceChild(newWishlistBtn, wishlistBtn);
        
        newWishlistBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const { id } = getUrlParams();
            const product = allProducts[id];
            
            if (product) {
                if (wishlistManagerProduct.isInWishlist(product.id)) {
                    wishlistManagerProduct.removeFromWishlist(product.id);
                    updateWishlistButtonState();
                    showToast('Removed from wishlist!', 'error');
                } else {
                    const added = wishlistManagerProduct.addToWishlist(product);
                    if (added) {
                        updateWishlistButtonState();
                        showToast('Added to wishlist!', 'success');
                    } else {
                        showToast('Already in wishlist!', 'error');
                    }
                }
            }
        });
        
        updateWishlistButtonState();
    }
}

class RatingManager {
    constructor() {
        this.ratingsKey = 'bookingRatings';
        this.init();
    }

    init() {
        if (!this.getAllRatings()) {
            this.saveAllRatings({});
        }
    }

        getAllRatings() {
            const ratings = localStorage.getItem(getUserScopedKey(this.ratingsKey));
            return ratings ? JSON.parse(ratings) : null;
        }

        saveAllRatings(ratings) {
            localStorage.setItem(getUserScopedKey(this.ratingsKey), JSON.stringify(ratings));
        }

    getBookRatings(bookId) {
        const allRatings = this.getAllRatings();
        return allRatings && allRatings[bookId] ? allRatings[bookId] : {
            average: 0,
            totalRatings: 0,
            userRatings: {}
        };
    }

    saveBookRatings(bookId, ratings) {
        const allRatings = this.getAllRatings() || {};
        allRatings[bookId] = ratings;
        this.saveAllRatings(allRatings);
    }

    submitRating(bookId, rating, userEmail) {
        const bookRatings = this.getBookRatings(bookId);
        
        bookRatings.userRatings[userEmail] = rating;
        
        const ratings = Object.values(bookRatings.userRatings);
        bookRatings.average = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
        bookRatings.totalRatings = ratings.length;
        
        this.saveBookRatings(bookId, bookRatings);
        
        return bookRatings;
    }

    getUserRating(bookId, userEmail) {
        const bookRatings = this.getBookRatings(bookId);
        return bookRatings.userRatings[userEmail] || null;
    }

    hasUserRated(bookId, userEmail) {
        return this.getUserRating(bookId, userEmail) !== null;
    }
}

const ratingManager = new RatingManager();

class CommentManager {
    constructor() {
        this.commentsKey = 'bookingComments';
        this.init();
    }

    init() {
        if (!this.getAllComments()) {
            this.saveAllComments({});
        }
    }

        getAllComments() {
        const comments = localStorage.getItem(this.commentsKey);
        return comments ? JSON.parse(comments) : null;
    }

    saveAllComments(comments) {
        localStorage.setItem(this.commentsKey, JSON.stringify(comments));
    }
        getBookComments(bookId) {
            const allComments = this.getAllComments();
            return allComments && allComments[bookId] ? allComments[bookId] : [];
}

    saveBookComments(bookId, comments) {
        const allComments = this.getAllComments() || {};
        allComments[bookId] = comments;
        this.saveAllComments(allComments);
    }

    addComment(bookId, comment) {
        const comments = this.getBookComments(bookId);
        comments.unshift(comment);
        this.saveBookComments(bookId, comments);
        return comments;
    }

    getUserComments(bookId, userEmail) {
        const comments = this.getBookComments(bookId);
        return comments.filter(comment => comment.userEmail === userEmail);
    }

    hasUserCommented(bookId, userEmail) {
        return this.getUserComments(bookId, userEmail).length > 0;
    }

    deleteComment(bookId, commentId) {
        const comments = this.getBookComments(bookId);
        const updatedComments = comments.filter(comment => comment.id !== commentId);
        this.saveBookComments(bookId, updatedComments);
        return updatedComments;
    }

    getCommentById(bookId, commentId) {
        const comments = this.getBookComments(bookId);
        return comments.find(comment => comment.id === commentId);
    }
}

const commentManager = new CommentManager();


function getCurrentUser() {
    try {
        const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
        if (!user) {
            console.error('No user found in storage');
            return null;
        }
        return JSON.parse(user);
    } catch (error) {
        console.error('Error getting current user:', error);
        return null;
    }
}


function deleteComment(commentId) {
    const { id } = getUrlParams();
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        showToast('You must be logged in to delete comments', 'error');
        return;
    }
    
    const comment = commentManager.getCommentById(id, commentId);
    
    if (!comment) {
        showToast('Comment not found', 'error');
        return;
    }
    
    if (comment.userEmail !== currentUser.email) {
        showToast('You can only delete your own comments', 'error');
        return;
    }
    
    createDeleteConfirmationToast(commentId);
}

function createDeleteConfirmationToast(commentId) {
    const existingToasts = document.querySelectorAll('.delete-confirmation-toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = 'delete-confirmation-toast';
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2E382E;
        color: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-family: inherit;
        width: 320px;
        border-left: 4px solid #ff4444;
    `;
    
    let countdown = 10; // 5 seconds countdown
    toast.innerHTML = `
        <div style="margin-bottom: 12px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="material-symbols-outlined" style="color: #ff4444;">warning</span>
                <strong style="flex: 1;">Delete Review?</strong>
            </div>
            <p style="margin: 0; font-size: 0.9rem; color: #e0e0e0;">This action cannot be undone</p>
        </div>
        
        <!-- Progress Bar -->
        <div style="width: 100%; height: 3px; background: rgba(255,255,255,0.2); border-radius: 2px; margin-bottom: 16px; overflow: hidden;">
            <div id="deleteProgressBar" style="width: 100%; height: 100%; background: #ff4444; border-radius: 2px; transition: width 0.1s linear;"></div>
        </div>
        
        <!-- Action Buttons -->
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="cancelDelete" style="
                background: rgba(255,255,255,0.1);
                color: white;
                border: 1px solid rgba(255,255,255,0.3);
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                display: flex;
                align-items: center;
                gap: 6px;
                transition: all 0.2s;
            ">
                <span class="material-symbols-outlined" style="font-size: 18px;">close</span>
                Cancel
            </button>
            <button id="confirmDelete" style="
                background: #ff4444;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                display: flex;
                align-items: center;
                gap: 6px;
                transition: all 0.2s;
            ">
                <span class="material-symbols-outlined" style="font-size: 18px;">check</span>
                Delete
            </button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    const progressBar = document.getElementById('deleteProgressBar');
    const cancelBtn = document.getElementById('cancelDelete');
    const confirmBtn = document.getElementById('confirmDelete');
    
    let progressWidth = 100;
    const countdownInterval = setInterval(() => {
        countdown--;
        progressWidth -= (100 / 10); 
        progressBar.style.width = `${progressWidth}%`;
        
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            performDelete(commentId);
            toast.remove();
        }
    }, 1000);
    
    cancelBtn.addEventListener('click', () => {
        clearInterval(countdownInterval);
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    });
    
    confirmBtn.addEventListener('click', () => {
        clearInterval(countdownInterval);
        performDelete(commentId);
        toast.remove();
    });
    
    cancelBtn.addEventListener('mouseenter', () => {
        cancelBtn.style.background = 'rgba(255,255,255,0.2)';
    });
    cancelBtn.addEventListener('mouseleave', () => {
        cancelBtn.style.background = 'rgba(255,255,255,0.1)';
    });
    
    confirmBtn.addEventListener('mouseenter', () => {
        confirmBtn.style.background = '#cc3333';
    });
    confirmBtn.addEventListener('mouseleave', () => {
        confirmBtn.style.background = '#ff4444';
    });
}

function performDelete(commentId) {
    const { id } = getUrlParams();
    const currentUser = getCurrentUser();
    
    commentManager.deleteComment(id, commentId);
   
    const userComments = commentManager.getUserComments(id, currentUser.email);
    if (userComments.length === 0) {
        const bookRatings = ratingManager.getBookRatings(id);
        delete bookRatings.userRatings[currentUser.email];
        
        const ratings = Object.values(bookRatings.userRatings);
        bookRatings.average = ratings.length > 0 ? 
            ratings.reduce((sum, r) => sum + r, 0) / ratings.length : 0;
        bookRatings.totalRatings = ratings.length;
        
        ratingManager.saveBookRatings(id, bookRatings);
    }
    
    showToast('Review deleted successfully!', 'success');
    updateReviewsDisplay(allProducts[id]);
    addCommentForm();
}

function addCommentForm() {
    console.log('addCommentForm called');
    
    const reviewsSection = document.querySelector('.reviews-section');
    if (!reviewsSection) {
        console.log('No reviews section found');
        return;
    }

    const existingForm = document.querySelector('.comment-form');
    if (existingForm) {
        console.log('Removing existing form');
        existingForm.remove();
    }

    const currentUser = getCurrentUser();
    const { id } = getUrlParams();
    
    console.log('Current user in addCommentForm:', currentUser);
    console.log('Book ID:', id);

    if (!currentUser) {
        console.error('No user found - this should not happen!');
        createCommentForm(reviewsSection, { email: 'test@user.com', name: 'Golteb Alimani' });
        return;
    }

    const hasCommented = commentManager.hasUserCommented(id, currentUser.email);
    console.log('User has commented:', hasCommented);
    
    if (hasCommented) {
        console.log('User already commented, showing indicator');
        const userCommentIndicator = document.createElement('div');
        userCommentIndicator.className = 'user-review-indicator';
        userCommentIndicator.innerHTML = `
            <img src="${currentUser.avatar || 'Assets/default-avatar.png'}" alt="${currentUser.name}" class="user-avatar-small">
            <span>You have already reviewed this book</span>
        `;
        reviewsSection.insertBefore(userCommentIndicator, reviewsSection.querySelector('.review-list'));
        return;
    }

    createCommentForm(reviewsSection, currentUser);
}

function createCommentForm(reviewsSection, currentUser) {
    console.log('Creating comment form for user:', currentUser);
    
    const commentForm = document.createElement('div');
    commentForm.className = 'comment-form';
    commentForm.innerHTML = `
        <h3>Write a Review</h3>
        <div class="rating-input">
            <label>Your Rating</label>
            <div class="rating-stars-input">
                <span class="star" data-rating="1">☆</span>
                <span class="star" data-rating="2">☆</span>
                <span class="star" data-rating="3">☆</span>
                <span class="star" data-rating="4">☆</span>
                <span class="star" data-rating="5">☆</span>
            </div>
        </div>
        <div class="comment-input">
            <textarea 
                class="comment-textarea" 
                placeholder="Share your thoughts about this book..."
                maxlength="500"
            ></textarea>
            <div class="char-count" style="text-align: right; font-size: 0.75rem; color: rgba(46, 56, 46, 0.6); margin-top: 0.25rem;">
                0/500 characters
            </div>
        </div>
        <div class="validation-error" style="color: #ff4444; font-size: 0.875rem; margin-top: 0.5rem; display: none;">
            Please write at least 10 characters for your review.
        </div>
        <button class="comment-submit-btn" disabled>Submit Review</button>
    `;

    reviewsSection.insertBefore(commentForm, reviewsSection.querySelector('.review-list'));
    console.log('Comment form inserted into DOM');

    initializeCommentForm(commentForm, currentUser);
}

function initializeCommentForm(form, currentUser) {
    const { id } = getUrlParams();
    const stars = form.querySelectorAll('.rating-stars-input .star');
    const textarea = form.querySelector('.comment-textarea');
    const charCount = form.querySelector('.char-count');
    const submitBtn = form.querySelector('.comment-submit-btn');
    const validationError = form.querySelector('.validation-error');

    let selectedRating = 0;
    let commentText = '';

    console.log('Initializing comment form with', stars.length, 'stars');

    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.rating);
            console.log('Star clicked, rating:', selectedRating);
            
            stars.forEach((s, index) => {
                const shouldBeFilled = (index + 1) <= selectedRating;
                s.textContent = shouldBeFilled ? '★' : '☆';
                s.classList.toggle('active', shouldBeFilled);
                s.style.color = shouldBeFilled ? '#50C9CE' : '#e5e7eb';
            });
            
            updateSubmitButton();
        });

        star.addEventListener('mouseenter', function() {
            const hoverRating = parseInt(this.dataset.rating);
            stars.forEach((s, index) => {
                if (index + 1 <= hoverRating) {
                    s.style.color = '#45a8ac';
                }
            });
        });

        star.addEventListener('mouseleave', function() {
            stars.forEach((s, index) => {
                if (index + 1 > selectedRating) {
                    s.style.color = '#e5e7eb';
                } else {
                    s.style.color = '#50C9CE';
                }
            });
        });
    });

    textarea.addEventListener('input', function() {
        commentText = this.value.trim();
        charCount.textContent = `${commentText.length}/500 characters`;
        
        if (commentText.length > 0 && commentText.length < 10) {
            validationError.style.display = 'block';
        } else {
            validationError.style.display = 'none';
        }
        
        updateSubmitButton();
        
        console.log('Textarea input:', commentText.length, 'characters');
    });

    function updateSubmitButton() {
        const isValid = selectedRating > 0 && commentText.length >= 10;
        console.log('Submit button validation - Rating:', selectedRating, 'Text length:', commentText.length, 'Valid:', isValid);
        
        submitBtn.disabled = !isValid;
        
        if (isValid) {
            submitBtn.style.backgroundColor = 'var(--primary)';
            submitBtn.style.cursor = 'pointer';
            submitBtn.style.opacity = '1';
        } else {
            submitBtn.style.backgroundColor = 'rgba(80, 201, 206, 0.3)';
            submitBtn.style.cursor = 'not-allowed';
            submitBtn.style.opacity = '0.6';
        }
    }

    submitBtn.addEventListener('click', function() {
        console.log('Submit button clicked - Rating:', selectedRating, 'Text length:', commentText.length);
        
        if (selectedRating > 0 && commentText.length >= 10) {
            const comment = {
                id: Date.now(),
                userEmail: currentUser.email,
                userName: currentUser.name,
                userAvatar: currentUser.avatar || 'Assets/default-avatar.png',
                rating: selectedRating,
                comment: commentText,
                date: new Date().toISOString(),
                timestamp: Date.now()
            };

            console.log('Submitting comment:', comment);

            commentManager.addComment(id, comment);
            ratingManager.submitRating(id, selectedRating, currentUser.email);

            showToast('Thank you for your review!', 'success');

            updateReviewsDisplay(allProducts[id]);
            addCommentForm();

            setTimeout(() => {
                const userReview = document.querySelector(`[data-comment-id="${comment.id}"]`);
                if (userReview) {
                    userReview.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
        } else {
            console.log('Submit validation failed');
            if (commentText.length < 10) {
                validationError.style.display = 'block';
                validationError.textContent = 'Please write at least 10 characters for your review.';
            }
            showToast('Please select a rating and write at least 10 characters', 'error');
        }
    });

    setTimeout(updateSubmitButton, 100);
    
    submitBtn.addEventListener('mousedown', function() {
        console.log('Submit button mousedown event');
    });
}

function updateReviewsDisplay(product) {
    const { id } = getUrlParams();
    const bookRatings = ratingManager.getBookRatings(id);
    const bookComments = commentManager.getBookComments(id);
    
    // Count ACTUAL total: 2 trolls + actual user comments
    const userCommentCount = bookComments.filter(comment => 
        comment.userEmail !== 'adrian@example.com' && 
        comment.userEmail !== 'golteb@example.com'
    ).length;
    
    const totalReviews = 2 + userCommentCount;
    
    console.log('=== REVIEWS DEBUG ===');
    console.log('User comments:', userCommentCount);
    console.log('Total reviews:', totalReviews);
    
    let totalRating = 0;
    let ratingCount = 0;
    
    totalRating += 5; 
    totalRating += 4; 
    ratingCount += 2;
    
    if (bookRatings.userRatings) {
        Object.values(bookRatings.userRatings).forEach(rating => {
            if (rating >= 1 && rating <= 5) {
                totalRating += rating;
                ratingCount++;
                console.log(`Added user rating to average: ${rating} stars`);
            }
        });
    }
    
    const averageRating = ratingCount > 0 ? (totalRating / ratingCount) : 4.5;
    
    console.log('Total rating sum:', totalRating);
    console.log('Rating count:', ratingCount);
    console.log('Average rating:', averageRating);
    console.log('=== END DEBUG ===');
    
    const ratingScore = document.querySelector('.rating-score');
    const ratingCountElement = document.querySelector('.rating-count');
    
    if (ratingScore) {
        ratingScore.textContent = averageRating.toFixed(1);
    }
    
    if (ratingCountElement) {
        ratingCountElement.textContent = `Based on ${totalReviews} reviews`;
    }
    
    updateRatingBars(bookRatings, product, totalReviews);
    updateReviewList(bookComments);
}

function updateReviewList(comments) {
    const reviewList = document.querySelector('.review-list');
    if (!reviewList) return;

    reviewList.innerHTML = '';

    const sampleReviews = [
        {
            id: 'sample1',
            userEmail: 'adrian@example.com',
            userName: 'Adrian Rasay',
            userAvatar: 'Assets/images.jpg',
            rating: 5,
            comment: 'I have read the review below me and the answer is yes. This is amazing!',
            date: '2025-10-15T00:00:00.000Z',
            timestamp: 1
        },
        {
            id: 'sample2', 
            userEmail: 'golteb@example.com',
            userName: 'Golteb Alimani',
            userAvatar: 'Assets/FeelsDankMan.png',
            rating: 4,
            comment: 'Wow, what an amazing book! aklab ba si Zairhyll irl?',
            date: '2025-10-09T00:00:00.000Z',
            timestamp: 2
        }
    ];

    sampleReviews.forEach(comment => {
        const reviewItem = createReviewItem(comment, false);
        reviewList.appendChild(reviewItem);
    });

    comments.forEach(comment => {
        const reviewItem = createReviewItem(comment, true);
        reviewList.appendChild(reviewItem);
    });
}

function createReviewItem(comment, isDeletable) {
    const currentUser = getCurrentUser();
    const isOwnComment = currentUser && comment.userEmail === currentUser.email;
    const isTrollComment = comment.userEmail === 'adrian@example.com' || comment.userEmail === 'golteb@example.com';
    
    let avatarUrl = comment.userAvatar;
    
    if (isOwnComment && currentUser && !isTrollComment) {
        const avatarKey = `user_avatar_${currentUser.email}`;
        const latestAvatar = localStorage.getItem(avatarKey);
        
        if (latestAvatar) {
            avatarUrl = latestAvatar;
            console.log('Using updated avatar from localStorage for user comment');
            
            const { id } = getUrlParams();
            const comments = commentManager.getBookComments(id);
            const commentIndex = comments.findIndex(c => c.id === comment.id);
            if (commentIndex > -1 && comments[commentIndex].userAvatar !== avatarUrl) {
                comments[commentIndex].userAvatar = avatarUrl;
                commentManager.saveBookComments(id, comments);
            }
        } else if (currentUser.avatar) {
            avatarUrl = currentUser.avatar;
        }
    }
    
    if ((!avatarUrl || avatarUrl.includes('default-avatar.png')) && !isTrollComment) {
        avatarUrl = 'Assets/default-avatar.png';
    }
    
    const reviewItem = document.createElement('div');
    reviewItem.className = 'review-item';
    reviewItem.setAttribute('data-comment-id', comment.id);
    
    const reviewDate = new Date(comment.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const starsHtml = Array.from({length: 5}, (_, i) => 
        `<span class="material-symbols-outlined" style="color: ${i < comment.rating ? '#50C9CE' : 'rgba(80, 201, 206, 0.3)'}">star</span>`
    ).join('');

    const deleteButton = (isDeletable && isOwnComment && !isTrollComment) ? `
        <button class="delete-comment-btn" data-comment-id="${comment.id}" title="Delete review">
            <span class="material-symbols-outlined">delete</span>
        </button>
    ` : '';

    reviewItem.innerHTML = `
        ${deleteButton}
        <img src="${avatarUrl}" alt="${comment.userName}" class="review-avatar">
        <div class="review-content">
            <div class="review-header">
                <div>
                    <p class="reviewer-name">${comment.userName}</p>
                    <p class="review-date">${reviewDate}</p>
                </div>
                <div class="review-stars">
                    ${starsHtml}
                </div>
            </div>
            <p class="review-text">${comment.comment}</p>
        </div>
    `;
    
    if (isDeletable && isOwnComment && !isTrollComment) {
        const deleteBtn = reviewItem.querySelector('.delete-comment-btn');
        deleteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            deleteComment(comment.id);
        });
    }
    
    return reviewItem;
}

function updateRatingBars(bookRatings, product, totalReviews) {
    const ratingBars = document.querySelector('.rating-bars');
    if (!ratingBars) return;
    
    const distribution = calculateRatingDistribution(bookRatings, product, totalReviews);
    
    ratingBars.innerHTML = '';
    
    for (let i = 5; i >= 1; i--) {
        const percentage = distribution[i] || 0;
        
        const ratingBar = document.createElement('div');
        ratingBar.className = 'rating-bar';
        ratingBar.innerHTML = `
            <span class="bar-label">${i} star</span>
            <div class="bar-container">
                <div class="bar-fill" style="width: ${percentage}%"></div>
            </div>
            <span class="bar-percentage">${percentage}%</span>
        `;
        ratingBars.appendChild(ratingBar);
    }
}

function calculateRatingDistribution(bookRatings, product, totalReviews) {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    
    console.log('=== RATING CALCULATION DEBUG ===');
    console.log('Total reviews:', totalReviews);
    console.log('Book ratings from manager:', bookRatings);

    distribution[5] += 1; 
    distribution[4] += 1;
    
    if (bookRatings.userRatings && Object.keys(bookRatings.userRatings).length > 0) {
        Object.values(bookRatings.userRatings).forEach(rating => {
            if (rating >= 1 && rating <= 5) {
                distribution[rating]++;
                console.log(`Added user rating: ${rating} stars`);
            }
        });
    }
    
    console.log('Raw distribution counts:', distribution);
    
    const totalCount = Object.values(distribution).reduce((sum, count) => sum + count, 0);
    console.log('Total count of ratings:', totalCount);
    
    Object.keys(distribution).forEach(key => {
        distribution[key] = totalCount > 0 ? 
            Math.round((distribution[key] / totalCount) * 100) : 0;
    });
    
    console.log('Final distribution percentages:', distribution);
    console.log('=== END DEBUG ===');
    
    return distribution;
}

function updateReviews(product) {
    updateReviewsDisplay(product);
    addCommentForm();
}

function addRatingStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .interactive-rating {
            margin: 2rem 0;
            padding: 1.5rem;
            background: rgba(80, 201, 206, 0.05);
            border-radius: 8px;
            border: 1px solid rgba(80, 201, 206, 0.2);
        }
        
        .rate-book-section h3 {
            margin-bottom: 0.5rem;
            color: var(--text-light);
            font-size: 1.25rem;
        }
        
        .rate-book-section p {
            margin-bottom: 1rem;
            color: rgba(46, 56, 46, 0.7);
        }
        
        .interactive-stars {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        
        .interactive-stars .star {
            font-size: 2rem;
            cursor: pointer;
            transition: all 0.2s ease;
            color: #ccc;
        }
        
        .interactive-stars .star:hover {
            transform: scale(1.2);
        }
        
        .submit-rating-btn {
            background: var(--primary);
            color: var(--background-dark);
            border: none;
            padding: 0.75rem 2rem;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1rem;
        }
        
        .submit-rating-btn:hover:not(:disabled) {
            background: rgba(80, 201, 206, 0.9);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(80, 201, 206, 0.3);
        }
        
        .submit-rating-btn:disabled {
            background: rgba(80, 201, 206, 0.3);
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
    `;
    document.head.appendChild(style);
}

function testCommentDeletion() {
    const { id } = getUrlParams();
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        console.log('No user logged in - comment deletion will not work');
        return;
    }
    
    const userComments = commentManager.getUserComments(id, currentUser.email);
    console.log('User comments that can be deleted:', userComments);
    
    userComments.forEach(comment => {
        console.log('Deletable comment:', comment.id, comment.comment);
    });
}

function deleteGuestComment() {
    const { id } = getUrlParams();
    const comments = commentManager.getBookComments(id);
    
    if (comments.length > 0) {
        const guestComment = comments.find(comment => 
            comment.userEmail !== 'adrian@example.com' && 
            comment.userEmail !== 'golteb@example.com'
        );
        
        if (guestComment) {
            if (confirm('Delete the guest comment?')) {
                commentManager.deleteComment(id, guestComment.id);
                showToast('Guest comment deleted!', 'success');
                updateReviewsDisplay(allProducts[id]);
                addCommentForm();
            }
        } else {
            showToast('No guest comment found', 'error');
        }
    } else {
        showToast('No comments found', 'error');
    }
}
function debugRatingSystem() {
    const { id } = getUrlParams();
    const bookRatings = ratingManager.getBookRatings(id);
    const bookComments = commentManager.getBookComments(id);
    
    console.log('=== RATING SYSTEM DEBUG ===');
    console.log('All comments:', bookComments);
    console.log('All ratings:', bookRatings);
    console.log('User ratings count:', bookRatings.userRatings ? Object.keys(bookRatings.userRatings).length : 0);
    console.log('=== END DEBUG ===');
}
function initScrollAnimations() {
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

    const reviewsSection = document.querySelector('.reviews-section');
    if (reviewsSection) {
        observer.observe(reviewsSection);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadProduct();
    cartManager.updateCartCount();
    addRatingStyles();
    setupAddToCart();
    setupSearch();
    setupWishlist();
    updateWishlistButtonState();
    setTimeout(debugRatingSystem, 2000);
    initScrollAnimations();
    
    setTimeout(debugWishlist, 1000);
    setTimeout(() => {
        console.log('Running delete button fix...');
        const { id } = getUrlParams();
        const currentUser = getCurrentUser();
        const userComments = commentManager.getUserComments(id, currentUser.email);
        
        console.log('User comments found:', userComments.length);
        userComments.forEach(comment => {
            console.log('User comment:', comment.id, comment.comment);
        });
        
        updateReviewsDisplay(allProducts[id]);
        testCommentDeletion();
    }, 2000);
});