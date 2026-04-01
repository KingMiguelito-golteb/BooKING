// Data
const newArrivals = [
    {
        id: 1,
        title: "The Enchanted Forest",
        description: "A tale of magic and adventure.",
        image: "Assets/book1.png",
    },
    {
        id: 2,
        title: "The Silent Witness",
        description: "A thrilling mystery.",
        image: "Assets/book2.png",
    },
    {
        id: 3,
        title: "Beyond the Stars",
        description: "Explore the future.",
        image: "Assets/book3.png",
    },
    {
        id: 4,
        title: "Echoes of the Past",
        description: "A journey through history.",
        image: "Assets/book4.png",
    },
    {
        id: 5,
        title: "The City of Dreams",
        description: "A story of ambition and love.",
        image: "Assets/book5.png",
    },
];

const bestsellers = [
    {
        id: 6,
        title: "Midnight Secrets",
        description: "A page-turning thriller.",
        image: "Assets/book7.png",
    },
    {
        id: 7,
        title: "Love in Bloom",
        description: "A heartwarming romance.",
        image: "Assets/book8.png",
    },
    {
        id: 8,
        title: "Eternal Flame",
        description: "A coming-of-age story.",
        image: "Assets/book24.png",
    },
    {
        id: 9,
        title: "The Silent Observer",
        description: "A gritty detective story.",
        image: "Assets/book22.png",
    },
    {
        id: 10,
        title: "Whispers of the Wind",
        description: "An epic adventure.",
        image: "Assets/book23.png",
    },
];

const categories = [
    {
        id: 1,
        name: "Fantasy",
        image: "Assets/Fantasy.png",
    },
    {
        id: 2,
        name: "Mystery",
        image: "Assets/Mystery.jpg",
    },
    {
        id: 3,
        name: "Science Fiction",
        image: "Assets/Science.jpg",
    },
    {
        id: 4,
        name: "Historical Fiction",
        image: "Assets/History.jpg",
    },
    {
        id: 5,
        name: "Contemporary",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    },
    {
        id: 6,
        name: "Thriller",
        image: "Assets/Thriller.webp",
    },
    {
        id: 7,
        name: "Romance",
        image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop",
    },
    {
        id: 8,
        name: "Young Adult",
        image: "Assets/YoungAdult.jpg",
    },
];

// Carousel Class
class Carousel {
    constructor(carouselId, leftBtnId, rightBtnId, books) {
        this.carousel = document.getElementById(carouselId);
        this.leftBtn = document.getElementById(leftBtnId);
        this.rightBtn = document.getElementById(rightBtnId);
        this.books = books;
        this.currentIndex = 0;
        this.itemsToShow = this.getItemsToShow();
        
        this.init();
        this.updateButtons();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.itemsToShow = this.getItemsToShow();
            this.currentIndex = 0;
            this.updateCarousel();
        });
    }

    getItemsToShow() {
        if (window.innerWidth >= 1024) return 4;
        if (window.innerWidth >= 768) return 3;
        return 2;
    }

    init() {
        // Render books
        this.books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <a href="productDetails.html?id=${book.id}" class="book-link">
                <img src="${book.image}" alt="${book.title}" class="book-image">
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-description">${book.description}</p>
                </div>
            </a>
        `;
            this.carousel.appendChild(bookCard);
        });

       
        this.leftBtn.addEventListener('click', () => this.prev());
        this.rightBtn.addEventListener('click', () => this.next());
    }

    updateCarousel() {
        const cardWidth = this.carousel.querySelector('.book-card').offsetWidth;
        const gap = 24; 
        const offset = -(this.currentIndex * (cardWidth + gap));
        this.carousel.style.transform = `translateX(${offset}px)`;
        this.updateButtons();
    }

    updateButtons() {
        const maxIndex = Math.max(0, this.books.length - this.itemsToShow);
        this.leftBtn.disabled = this.currentIndex === 0;
        this.rightBtn.disabled = this.currentIndex >= maxIndex;
    }

    next() {
        const maxIndex = Math.max(0, this.books.length - this.itemsToShow);
        if (this.currentIndex < maxIndex) {
            this.currentIndex++;
            this.updateCarousel();
        }
    }

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateCarousel();
        }
    }
}

// Initialize Categories Grid
function initCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <img src="${category.image}" alt="${category.name}" class="category-image">
            <div class="category-overlay">
                <h3 class="category-name">${category.name}</h3>
            </div>
        `;
        categoriesGrid.appendChild(categoryCard);
    });
}

// Cart Manager for Home Page
// Cart Manager for Home Page
class CartManagerHome {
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

function initAnimeJsExample() {
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach(title => {
        const text = title.textContent;
        const originalStyle = window.getComputedStyle(title);
        
        title.innerHTML = '';
        
        const chars = text.split('').map(char => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.display = 'inline-block';
            span.style.whiteSpace = 'pre'; // This preserves spaces!
            title.appendChild(span);
            return span;
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    function runAnimation() {
                        anime({
                            targets: chars,
                            translateY: [
                                { value: -44, ease: 'easeOutExpo', duration: 600 },
                                { value: 0, ease: 'easeOutBounce', duration: 800, delay: 100 }
                            ],
                            rotate: '-1turn',
                            delay: anime.stagger(50),
                            easing: 'easeInOutCirc',
                            complete: function() {
                                // Wait 3 seconds then run again
                                setTimeout(runAnimation, 3000);
                            }
                        });
                    }
                    
                    runAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(title);
    });
}



function setupWishlistButtons() {
    document.addEventListener('click', function(e) {
        // Check if wishlist button was clicked
        if (e.target.closest('.wishlist-btn') || e.target.closest('.btn-secondary')) {
            e.preventDefault();
            
            const button = e.target.closest('.wishlist-btn') || e.target.closest('.btn-secondary');
            const productId = button.getAttribute('data-product-id');
            
            if (productId && allProducts[productId]) {
                const product = allProducts[productId];
                const added = wishlistManager.addToWishlist(product);
                
                if (added) {
                    alert(`${product.title} has been added to your wishlist!`);
                    updateWishlistButtonUI(button, true);
                } else {
                    alert(`${product.title} is already in your wishlist!`);
                }
            }
        }
    });
}

function updateWishlistButtonUI(button, isInWishlist) {
    if (isInWishlist) {
        button.innerHTML = '<span class="material-symbols-outlined">favorite</span>';
        button.style.color = '#ff4444';
    } else {
        button.innerHTML = '<span class="material-symbols-outlined">favorite_border</span>';
        button.style.color = '';
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
          
                const sectionTitle = entry.target.querySelector('.section-title');
                if (sectionTitle) {
                    sectionTitle.classList.add('animate');
                }

                const bookCards = entry.target.querySelectorAll('.book-card');
                bookCards.forEach(card => {
                    card.classList.add('animate');
                });

                const categoryCards = entry.target.querySelectorAll('.category-card');
                categoryCards.forEach(card => {
                    card.classList.add('animate');
                });
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}


document.addEventListener('DOMContentLoaded', function() {

    new Carousel('newArrivalsCarousel', 'newArrivalsLeft', 'newArrivalsRight', newArrivals);
    new Carousel('bestsellersCarousel', 'bestsellersLeft', 'bestsellersRight', bestsellers);
    
    
    initCategories();
    
    const cartManager = new CartManagerHome();
    cartManager.updateCartCount();
    
    initScrollAnimations();
    
    setupWishlistButtons();

     initAnimeJsExample();
  
    
    window.addEventListener('pageshow', function() {
        cartManager.updateCartCount();
    });
});

