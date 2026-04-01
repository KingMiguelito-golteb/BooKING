document.addEventListener('DOMContentLoaded', function() {
    const books = [
        {
            id: 11,
            title: "The Midnight Library",
            author: "Matt Haig",
            price: 150.99,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp7zlfV4SVCgtQ-TjOTZ33OtKatHbsAtt_EBaf4g-C6K7Fx9vXzqnYqs-yVVqJ_BOVt3Uh8lVik0dSRY0cvPpFdKasCiK2xHe9UAMfXHVfT--N7P7FcSc2pl-tg5iIx9dguwMGGSL98gxD87GPuFBcX19VCF6RTTXiLZsyBS7diGgPJ6aQjA2HcdM0mAp_owyNK58dGErXPedhARud9ZZs63KM1Um0Mh_MdiEulZGKM1ocLWX3B8H1GykTwrVEFiIlciIrsHJ5xDyO"
        },
        {
            id: 12,
            title: "Where the Crawdads Sing",
            author: "Delia Owens",
            price: 170.50,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbqrv7eBhktganvEaNRc9dz6EztYcJMy25M7dvYqzC4kmqBopAEM-iWnOEtpwaWGhC10wOtlUhYu_OpMJgMLK4Am1dKd1hmPOBfv24OH7FxjKX-wQTwfwJpyWZTSnR2iMuwZn0QdDT8EdeXQWzQ26x82t9a0R1_53a_DUDeph1ZMZHRqsQDKNIkOIcaO-SP4nqncv9tFy6sniBSa256E8eXrogs_PcdqQ3tVP6oNNObQZ7bSckCM_wKUPnXSiQVgmD0m9VHP6LOL3m"
        },
        {
            id: 13,
            title: "The Silent Patient",
            author: "Alex Michaelides",
            price: 142.75,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuA97rsfacInqz1b9EV2fRlTU-FfZYebddg11AxqyFDXv_Vma0oC2g1priHjfeVFFKCDHoYPgRGis9RtYsQf6tzwCh_3PQ8MPDAI_SIB2EQgSCeHwBGmChwjazLLtTJxLaj4OpnRUk2Gh-yDPZ7ATMqNk7AgVq4TsPhuBHO4P7Y5iBf9hBiULScMVAaEckQ15WU9KV12QfDTOT2Jt3CzK3fps1V7Lu8a8AquuLc75wneKGFLWIso0_8IjRE_ybAt_Cz4oMajS7h165YJ"
        },
        {
            id: 14,
            title: "The Seven Husbands of...",
            author: "Taylor Jenkins Reid",
            price: 155.50,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-bzKq2LZ0OAZTq9ikW9sAUHqxPpjZiLxviAKszYsr8sXUH_IgCEGkqXp5Z-F9Ci1N_A9crx9Mc5Y_Tp7AsVME5AQdnH5mC0YH7pk_nMsUOnx5QDQZX470qBArKs4fgRrzlWr8NMYAteO1f4Nw7JxfNGhDQZx0-KmnzRHd2BwYMetV_jP4eTv1gMf8-8nmRsXPJOVGBv7EaoZ1TzCMdHK8MeCW5nGrkUW9KlpekqPy7qLIe6oQPOD_qBNLx5YtX1dZYTkDk2f-FVHp"
        },
        {
            id: 15,
            title: "Project Hail Mary",
            author: "Andy Weir",
            price: 180.00,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdpw1zqGk4JGbxlKZKaeVNH10GbTYls_xTPTB_LECej1QseeejPNxYic8yYYI0FeYtqDgztacCe_QK1ARqcrpjAI1R-8XlQHMV3gjLh75S7tGhJQ7-fFZ3yfvP5u9k5FIlwxxU1elQiEpVwLgvKDsthpy9mNIjVdpyrO2rL-RSdqNkfwwqZjOq7OcyCOCY95LJcz255QGVeRCFnxRRUa3yry1dhbHUizDjQ971aNxkaUBe5St2f5TekvMOl_v0WGB2qQeL1xX8txiJ"
        },
        {
            id: 16,
            title: "It Ends With Us",
            author: "Colleen Hoover",
            price: 123.45,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfodqNyIPbZZQWgN7CveIEng7ZiHYNjH1KkRkio8IsJg34V4vbqmq1H8v3imQY74ap-rOTPibdkHY-xkA3mZqUkhvVVwmCdQNZ90p1I6Dynvpwd3AlPGAQmjrHdElDoigKBkKutzjTyL3kQBC-jJ549CPrPZoHl2UJmgb-dk_E2158ClleviAN-TVV_GBIuCza5-QjZJHScRCkfUS6Q7tX7SptNQVNt7CYIeS0no025AFt-77wOnBp2GC-fxCW0tAJQBkk1lzmIMCT"
        },
        {
            id: 17,
            title: "Verity",
            author: "Colleen Hoover",
            price: 110.00,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjIPumQQmWHJNxpGocysqSoj9_FVwQUthAHhEkf5rhg-BGFVe05Bfm7ksQ4cvhSAYapqDxHWtp3mHZ4Ctd6LGI1hu6Yb4BKTSUn3AcgMMeXRkvK-eTt4mhJ7JtjHaFlucCMOksxMQZr4ntplrBwWnbj6OACkkGY3mYQivcL-jabNrkGgzuJVgjCrsl31SVoofPXtlBRqadwDCyt5wHIG5goONGsyYCel7LudeOeJN8Jti9aK18fPpdXFLafL1iFfnQ08AF-QoyuVvX"
        },
        {
            id: 18,
            title: "The Love Hypothesis",
            author: "Ali Hazelwood",
            price: 135.80,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKF210-0O0buMWqJOpP00e-FNi0LOjB83NhlhPQ2ixY1rF6KjfS-JPTIkRsTFKgJuVDwOlq4NMx3m9oseMOGse18mpfCKIO-xYnb243oIjpC8TkJ5fvBfboG0q-yGWGL-t-iRXGo0Q8lxHsSvgr-EvAYUkXPzWkvxTHb_sE7p14fCxLW0ZqOAi19PLIu4mm9qCzeYvv29GBaJhUaZpohqtFKm85Ai4zKPBRgrbTAV5h61K_uOnp9JMafssxyjUc1mlWmKTfj5GOrFp"
        },
        {
            id: 19,
            title: "The Spanish Love Deception",
            author: "Elena Armas",
            price: 140.99,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK4dwMS_6tG96Q9uu3tVsF2d4ELNJh-44OKMvnCe0Uf4uMpLEwTJ0Y3o2cGRGwE3XS2-cyJLqHvyUByRw-6Aqz8168SzpWqt18KHouf7mtKfHsBp1v9ykExGuXPic_voEe5NtsEBLdNQaK35p-M4nkBIE84MddRTZn8Ciz6xcX9SQarRHNQ3hpiPoc3_Z5A4jda-RvHGSmRtRU0dsNVx8eDpAbWBYHNU8MQsdNUbj_km1kI0fqZ1U8F_pjQyY9-1BnBMJU3iZU4rqK"
        },
        {
            id: 20,
            title: "The Invisible Life of...",
            author: "V.E. Schwab",
            price: 190.99,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiu_rP22dSssq7Cg5O7bUHoBe_r5fQ29YjjgnaFcIza90dcomB8kTlmWhIFdNc5eza95l9FgFDv7yoEq15xEn07j3jhG5B42UX8g8Q-B5ck2TAQLHxlmMl2wEG9DQDAIT487ELlHZu7KwDHFbwJZqFpscAe7BlMMSqMFP2LU2CpyZ5DDTShQGD8OTmV92X8PzEuqrz_3kxThUlVxxGpsHTiPcDwKMhKr3o1r-c3uIaPgfMSiGYpdWkBiG81PJVrzz82zR2w-h_jBZ2"
        },
        {
            id: 21,
            title: "Ugly Love",
            author: "Colleen Hoover",
            price: 100.50,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsM-LJZ5DmBApsxZ7Das_VfQXrhGlNb6B_05XPYYFC4YCGFLobCNOVrU6GwsS79F_7s0IBzoaRl8XHrgVoG1CyBcIB6YdxROyJRXoLAws9A5-4dRO_bF2yRhCOwrpAOhA7CovXzSKBpEuIXFsuw-ictplDNKmUUSF9BH52a5zV057HMXFl_OPHLlsb_QoREJfEG07xjjO0xiK55fOBNwxp2d37FP_mnRtjX1HHhhQAhZowHEqxFNTRnIchjIXF0M2HyJw-Wifh_-G"
        },
        {
            id: 22,
            title: "The Song of Achilles",
            author: "Madeline Miller",
            price: 160.99,
            cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCljXFRzc2A7uA9IRjumzeLf3ewiNMjtWnteiWV3gOJsoqkxGZ1ZHbiut9jo5tc4YCuSILD1W3PF64n1K-fytK3ISyqCsBdly5YPzZ0To1tl0l2eJmuPuZRLKX-kfp6d7n3A_wpuPri2h0whj2I88zOUqaP0DJgLroXjwF67yGNI310qGIlaP8h2K7GgQdZnIgAgw6y1Did65nVBAUCDdFLt3t_t9-VWZHq5sCjTXhV3rafIkAOPnMyCOT98gigFqU1n4ZsmPhTsEIp"
        }
    ];

    const newArrivalBooks = [
        {
            id: 1,
            title: "The Enchanted Forest",
            author: "Elena Rivers",
            price: 199.00,
            cover: "Assets/book1.png"
        },
        {
            id: 2,
            title: "The Silent Witness",
            author: "Michael Thorn",
            price: 199.00,
            cover: "Assets/book2.png"
        },
        {
            id: 3,
            title: "Beyond the Stars",
            author: "Dr. Sarah Chen",
            price: 149.00,
            cover: "Assets/book3.png"
        },
        {
            id: 4,
            title: "Echoes of the Past",
            author: "James Wellington",
            price: 159.00,
            cover: "Assets/book4.png"
        },
        {
            id: 5,
            title: "The City of Dreams",
            author: "Olivia Martinez",
            price: 129.00,
            cover: "Assets/book5.png"
        }
    ];

    const bestsellerBooks = [
        {
            id: 6,
            title: "Midnight Secrets",
            author: "Robert Blackwood",
            price: 119.00,
            cover: "Assets/book7.png"
        },
        {
            id: 7,
            title: "Love in Bloom",
            author: "Isabella Rose",
            price: 189.00,
            cover: "Assets/book8.png"
        },
        {
            id: 8,
            title: "Eternal Flame",
            author: "Thomas Evergreen",
            price: 179.00,
            cover: "Assets/book24.png"
        },
        {
            id: 9,
            title: "The Silent Observer",
            author: "Amanda Cross",
            price: 159.00,
            cover: "Assets/book22.png"
        },
        {
            id: 10,
            title: "Whispers of the Wind",
            author: "Marcus Ocean",
            price: 199.00,
            cover: "Assets/book23.png"
        }
    ];

    // Combine all books
    const allBooks = [...newArrivalBooks, ...bestsellerBooks, ...books];

    function createSkeletonScreen() {
        const skeletonGrid = document.querySelector('.skeleton-grid');
        const skeletonCount = 12;
        
        skeletonGrid.innerHTML = '';
        
        for (let i = 0; i < skeletonCount; i++) {
            const skeletonItem = document.createElement('div');
            skeletonItem.className = 'skeleton-item';
            skeletonItem.innerHTML = `
                <div class="skeleton-cover"></div>
                <div class="skeleton-info">
                    <div class="skeleton-line long"></div>
                    <div class="skeleton-line medium"></div>
                    <div class="skeleton-line price"></div>
                </div>
            `;
            skeletonGrid.appendChild(skeletonItem);
        }
    }

    function showActualContent() {
        const skeletonScreen = document.getElementById('skeleton-screen');
        const actualContent = document.getElementById('actual-content');
        
        skeletonScreen.style.display = 'none';
        actualContent.style.display = 'block';
        
        setTimeout(() => {
            actualContent.style.opacity = '1';
        }, 50);
    }

    function populateBooksGrid(booksToShow = allBooks) {
        const booksGrid = document.querySelector('.books-grid');
        booksGrid.innerHTML = '';

        booksToShow.forEach(book => {
            const bookItem = createBookItemWithWishlist(book);
            booksGrid.appendChild(bookItem);
        });
    }

    // Cart Manager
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
    // Wishlist Manager
class WishlistManagerShop {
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

    addToWishlist(book) {
        const wishlist = this.getWishlist();
        const existingItem = wishlist.find(item => item.id === book.id);
        
        if (!existingItem) {
            wishlist.push({
                id: book.id,
                title: book.title,
                author: book.author,
                price: book.price,
                image: book.cover,
                genre: book.genre || 'Unknown'
            });
            
            this.saveWishlist(wishlist);
            return true;
        }
        return false;
    }

    removeFromWishlist(bookId) {
        const wishlist = this.getWishlist();
        const updatedWishlist = wishlist.filter(item => item.id !== bookId);
        this.saveWishlist(updatedWishlist);
    }

    isInWishlist(bookId) {
        const wishlist = this.getWishlist();
        return wishlist.some(item => item.id === bookId);
    }
}
    // SIMPLE FILTER MANAGER - REPLACES DropdownManager
    class SimpleFilterManager {
        constructor() {
            this.currentFilters = {
                genre: 'all',
                author: 'all', 
                price: 'all',
                sort: 'bestsellers'
            };
            this.init();
        }

        init() {
            // Add event listeners to filter selects
            document.getElementById('genreFilter').addEventListener('change', (e) => {
                this.currentFilters.genre = e.target.value;
                this.applyAllFilters();
            });
            
            document.getElementById('authorFilter').addEventListener('change', (e) => {
                this.currentFilters.author = e.target.value;
                this.applyAllFilters();
            });
            
            document.getElementById('priceFilter').addEventListener('change', (e) => {
                this.currentFilters.price = e.target.value;
                this.applyAllFilters();
            });
            
            document.getElementById('sortFilter').addEventListener('change', (e) => {
                this.currentFilters.sort = e.target.value;
                this.applyAllFilters();
            });
        }

        applyAllFilters() {
            let filteredBooks = [...allBooks];
            
            // Apply genre filter
            if (this.currentFilters.genre !== 'all') {
                filteredBooks = this.filterByGenre(filteredBooks, this.currentFilters.genre);
            }
            
            // Apply author filter
            if (this.currentFilters.author !== 'all') {
                filteredBooks = this.filterByAuthor(filteredBooks, this.currentFilters.author);
            }
            
            // Apply price filter
            if (this.currentFilters.price !== 'all') {
                filteredBooks = this.filterByPrice(filteredBooks, this.currentFilters.price);
            }
            
            // Apply sorting
            filteredBooks = this.sortBooks(filteredBooks, this.currentFilters.sort);
            
            this.updateBooksGrid(filteredBooks);
        }

        filterByGenre(books, genre) {
            const genreMap = {
                'fantasy': ['fantasy', 'magic', 'dragon', 'enchanted', 'eternal', 'forest'],
                'mystery': ['mystery', 'silent', 'witness', 'observer', 'secret', 'patient'],
                'sci-fi': ['science fiction', 'sci-fi', 'future', 'space', 'galaxy', 'stars'],
                'romance': ['romance', 'love', 'relationship', 'bloom', 'hypothesis', 'deception'],
                'thriller': ['thriller', 'suspense', 'crime', 'detective', 'secret'],
                'fiction': ['fiction', 'novel', 'story', 'tale']
            };
            
            const keywords = genreMap[genre] || [genre];
            return books.filter(book => {
                const searchString = (book.title + ' ' + book.author).toLowerCase();
                return keywords.some(keyword => searchString.includes(keyword.toLowerCase()));
            });
        }

        filterByAuthor(books, authorSlug) {
            const authorMap = {
                'colleen-hoover': ['colleen hoover'],
                'matt-haig': ['matt haig'],
                'delia-owens': ['delia owens'],
                'taylor-reid': ['taylor jenkins reid'],
                'ali-hazelwood': ['ali hazelwood']
            };
            
            const authorNames = authorMap[authorSlug] || [authorSlug];
            return books.filter(book => 
                authorNames.some(name => book.author.toLowerCase().includes(name.toLowerCase()))
            );
        }

        filterByPrice(books, priceRange) {
            return books.filter(book => {
                switch(priceRange) {
                    case '0-100': return book.price < 100;
                    case '100-150': return book.price >= 100 && book.price <= 150;
                    case '150-200': return book.price > 150 && book.price <= 200;
                    case '200+': return book.price > 200;
                    default: return true;
                }
            });
        }

        sortBooks(books, sortType) {
            const sortedBooks = [...books];
            switch(sortType) {
                case 'bestsellers': return sortedBooks.sort((a, b) => a.id - b.id);
                case 'newest': return sortedBooks.sort((a, b) => b.id - a.id);
                case 'rating': return sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
                case 'price-low': return sortedBooks.sort((a, b) => a.price - b.price);
                case 'price-high': return sortedBooks.sort((a, b) => b.price - a.price);
                default: return sortedBooks;
            }
        }

        updateBooksGrid(books) {
            const booksGrid = document.querySelector('.books-grid');
            booksGrid.style.opacity = '0';
            
            setTimeout(() => {
                booksGrid.innerHTML = '';
                
                if (books.length === 0) {
                    booksGrid.innerHTML = `
                        <div class="no-books-message">
                            <h3>No books found</h3>
                            <p>Try adjusting your filters to see more results.</p>
                        </div>
                    `;
                } else {
                    books.forEach((book, index) => {
                        const bookItem = createBookItemWithWishlist(book);
                        bookItem.style.animationDelay = `${index * 0.1}s`;
                        booksGrid.appendChild(bookItem);
                    });
                }
                
                setTimeout(() => {
                    booksGrid.style.opacity = '1';
                }, 50);
            }, 300);
        }
    }

function createBookItemWithWishlist(book) {
    const bookItem = document.createElement('div');
    bookItem.className = 'book-item';
    
    const isInWishlist = wishlistManagerShop.isInWishlist(book.id);
    const wishlistIcon = isInWishlist ? 'favorite' : 'favorite_border';
    
    bookItem.innerHTML = `
        <div class="book-cover" style="background-image: url('${book.cover}')">
            <button class="wishlist-btn ${isInWishlist ? 'in-wishlist' : ''}" data-book-id="${book.id}">
                <span class="material-symbols-outlined">${wishlistIcon}</span>
            </button>
        </div>
        <div class="book-info">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p class="book-price">₱${book.price.toFixed(2)}</p>
        </div>
    `;
    
    bookItem.addEventListener('click', function(e) {
        if (!e.target.closest('.wishlist-btn')) {
            window.location.href = `productDetails.html?id=${book.id}`;
        }
    });
        
    const wishlistBtn = bookItem.querySelector('.wishlist-btn');
    wishlistBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const bookId = parseInt(this.getAttribute('data-book-id'));
        const bookData = allBooks.find(b => b.id === bookId);
        
        if (wishlistManagerShop.isInWishlist(bookId)) {
            wishlistManagerShop.removeFromWishlist(bookId);
            this.innerHTML = '<span class="material-symbols-outlined">favorite_border</span>';
            this.classList.remove('in-wishlist');
            showToast('Removed from wishlist', 'error');
        } else {
            const added = wishlistManagerShop.addToWishlist(bookData);
            if (added) {
                this.innerHTML = '<span class="material-symbols-outlined">favorite</span>';
                this.classList.add('in-wishlist');
                showToast('Added to wishlist!', 'success');
            }
        }
    });
    
    return bookItem;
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
            max-width: 300px;
        `;
        toast.innerHTML = `
            <span class="material-symbols-outlined" style="vertical-align: middle; margin-right: 8px;">
                ${type === 'success' ? 'favorite' : 'favorite'}
            </span>
            ${message}
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Add CSS for toast animations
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
            
    createSkeletonScreen();

    const cartManager = new CartManager();
    const wishlistManagerShop = new WishlistManagerShop();
    const filterManager = new SimpleFilterManager(); // Changed from dropdownManager

    setTimeout(() => {
        populateBooksGrid();
        showActualContent();
        cartManager.updateCartCount();
    }, 1500);

    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        if (searchTerm.length >= 3) {
            const filteredBooks = allBooks.filter(book => 
                book.title.toLowerCase().includes(searchTerm) || 
                book.author.toLowerCase().includes(searchTerm)
            );
            filterManager.updateBooksGrid(filteredBooks);
        } else if (searchTerm.length === 0) {
            filterManager.applyAllFilters();
        }
    });

    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'cart.html';
        });
    }

    document.getElementById('year').textContent = new Date().getFullYear();
});
function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}