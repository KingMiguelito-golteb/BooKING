document.addEventListener('DOMContentLoaded', function() {
    // Cart Manager
    class CartManager {
        constructor() {
            this.cartKey = 'bookingCart';
        }

        getCart() {
            const cart = localStorage.getItem(this.cartKey);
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

        function initFooter() {
        const yearElement = document.getElementById('year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
    
    initFooter();

    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            if (searchTerm.length >= 3) {
                console.log(`Searching for: ${searchTerm}`);
            }
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.includes('#')) {
                e.preventDefault();
                const targetId = href.split('#')[1];
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Scroll Animation Functionality
    function initScrollAnimations() {
        // Elements to animate
        const animatedElements = document.querySelectorAll(
            '.about-hero, .about-section, .team-section, .contact-section, .team-member'
        );
        
        animatedElements.forEach((element, index) => {
            if (element.classList.contains('about-hero')) {
                element.classList.add('fade-in');
            } 
            else if (element.classList.contains('team-member')) {
                element.classList.add('scale-in');
            }
            else if (element.classList.contains('about-section')) {
                if (index % 2 === 0) {
                    element.classList.add('slide-in-left');
                } else {
                    element.classList.add('slide-in-right');
                }
            }
            else if (element.classList.contains('contact-section')) {
                element.classList.add('fade-in');
            }
            else if (element.classList.contains('team-section')) {
                element.classList.add('fade-in');
            }
        });

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    if (entry.target.classList.contains('team-member')) {
                        const teamMembers = document.querySelectorAll('.team-member');
                        teamMembers.forEach(member => {
                            if (entry.target === member) {
                                member.classList.add('active');
                            }
                        });
                    }
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });

        const heroSection = document.querySelector('.about-hero');
        if (heroSection) {
            setTimeout(() => {
                heroSection.classList.add('active');
            }, 300);
        }
    }

    initScrollAnimations();

    // Team Member Modal Functionality
    const teamData = [
        {
            name: "Adrian Rasay",
            role: "PPT Reporter",
            image: "Assets/images.jpg",
            bio: "Adrian is our dedicated PPT Reporter who discussed the whole project in front of the class as well as the professor. He explained all the important details about our website such as the value, story, objective and etc. in creation of both the business and the website."
        },
        {
            name: "Golteb Alimani", 
            role: "Random Citizen",
            image: "Assets/FeelsDankMan.png",
            bio: `His actual name is "King Remo" and he uses Golteb Alimani as his alias for troll purposes. He is the one who proposed the actual business name and ideas for creating the website. He also designed and developed the website, though he would deny that if asked because of his humble nature.`
        },
        {
            name: "Zairhyll Cantilang",
            role: "Logo Designer", 
            image: "Assets/mungot.jpg",
            bio: "Zairhyll is the creative visionary behind our brand identity. As our Logo Designer, he masterfully combines artistic talent with strategic thinking to create memorable visual identities that truly resonate with our audience. His designs capture the essence of storytelling and the magic of books that define our brand."
        }
    ];

    const teamModal = document.getElementById('teamModal');
    const modalContainer = document.querySelector('.modal-container');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalClose');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentMemberIndex = 0;
    let isAnimating = false;

    // Open modal when team member is clicked
    document.querySelectorAll('.team-member').forEach((member, index) => {
        member.addEventListener('click', () => {
            currentMemberIndex = index;
            openModal(currentMemberIndex);
        });
    });

    // Close modal
    modalClose.addEventListener('click', closeModal);
    teamModal.addEventListener('click', (e) => {
        if (e.target === teamModal) {
            closeModal();
        }
    });

    // Navigation with slide animations
    prevBtn.addEventListener('click', () => {
        if (isAnimating) return;
        const newIndex = (currentMemberIndex - 1 + teamData.length) % teamData.length;
        navigateToMember(newIndex, 'prev');
    });

    nextBtn.addEventListener('click', () => {
        if (isAnimating) return;
        const newIndex = (currentMemberIndex + 1) % teamData.length;
        navigateToMember(newIndex, 'next');
    });

    function navigateToMember(newIndex, direction) {
        if (isAnimating) return;
        isAnimating = true;


        const exitAnimation = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
        modalContent.classList.add(exitAnimation);

    
        setTimeout(() => {

            currentMemberIndex = newIndex;
            updateModalContent(currentMemberIndex);


            const enterAnimation = direction === 'next' ? 'slide-in-right' : 'slide-in-left';
            modalContent.classList.remove(exitAnimation);
            modalContent.classList.add(enterAnimation);

            
            setTimeout(() => {
                modalContent.classList.remove(enterAnimation);
                isAnimating = false;
            }, 400);
        }, 300);
    }

            function openModal(index) {
            if (isAnimating) return;
            
            currentMemberIndex = index;
            updateModalContent(currentMemberIndex);
            
            modalContent.classList.add('pop-in');
            
            teamModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                modalContent.classList.remove('pop-in');
            }, 400);
        }

            function updateModalContent(index) {
                const member = teamData[index];
                
                modalContent.innerHTML = `
                    <div class="modal-image" style="flex: 0 0 280px; display: flex; align-items: flex-start;">
                        <img src="${member.image}" alt="${member.name}" style="width: 100%; height: auto; border-radius: 8px; border: 4px solid #3bdbe3; min-height: 300px; object-fit: cover;">
                    </div>
                    <div class="modal-info" style="flex: 1; display: flex; flex-direction: column; justify-content: flex-start;">
                        <h3 class="modal-name" style="font-size: 2.5rem; font-weight: 800; color: #333; margin-bottom: 0.5rem; line-height: 1.1;">${member.name}</h3>
                        <p class="modal-role" style="font-size: 1.5rem; color: #3bdbe3; font-weight: 600; margin-bottom: 2rem;">${member.role}</p>
                        <p class="modal-bio" style="font-size: 1.3rem; color: #666; line-height: 1.7;">${member.bio}</p>
                    </div>
                `;
            }

    function closeModal() {
        teamModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        

        modalContent.className = 'modal-content';
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (teamModal.classList.contains('active') && !isAnimating) {
            if (e.key === 'Escape') {
                closeModal();
            } else if (e.key === 'ArrowLeft') {
                const newIndex = (currentMemberIndex - 1 + teamData.length) % teamData.length;
                navigateToMember(newIndex, 'prev');
            } else if (e.key === 'ArrowRight') {
                const newIndex = (currentMemberIndex + 1) % teamData.length;
                navigateToMember(newIndex, 'next');
            }
        }
    });

    console.log('About page loaded successfully with animations!');
});