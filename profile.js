function getUserScopedKey(key) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || '{}');
        return user.email ? `${user.email}_${key}` : `guest_${key}`;
    } catch (error) {
        return `guest_${key}`;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Toast function for profile page
    function showToast(message, type = 'success') {
        const existingToasts = document.querySelectorAll('.profile-toast');
        existingToasts.forEach(toast => toast.remove());
        
        const toast = document.createElement('div');
        toast.className = 'profile-toast';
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
function showDownloadConfirmationToast() {
    const existingToasts = document.querySelectorAll('.download-confirmation-toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = 'download-confirmation-toast';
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
        border-left: 4px solid #50C9CE;
    `;
    
    let countdown = 15; 
    toast.innerHTML = `
        <div style="margin-bottom: 12px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="material-symbols-outlined" style="color: #50C9CE;">download</span>
                <strong style="flex: 1;">Download User Guide?</strong>
            </div>
            <p style="margin: 0; font-size: 0.9rem; color: #e0e0e0;">The User Guide PDF will be downloaded</p>
        </div>
        
        <!-- Progress Bar -->
        <div style="width: 100%; height: 3px; background: rgba(255,255,255,0.2); border-radius: 2px; margin-bottom: 16px; overflow: hidden;">
            <div id="downloadProgressBar" style="width: 100%; height: 100%; background: #50C9CE; border-radius: 2px; transition: width 0.1s linear;"></div>
        </div>
        
        <!-- Action Buttons -->
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="cancelDownload" style="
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
            <button id="confirmDownload" style="
                background: #50C9CE;
                color: #2E382E;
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
                Download
            </button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    const progressBar = document.getElementById('downloadProgressBar');
    const cancelBtn = document.getElementById('cancelDownload');
    const confirmBtn = document.getElementById('confirmDownload');
    
    let progressWidth = 100;
    const countdownInterval = setInterval(() => {
        countdown--;
        progressWidth -= 6.67;
        progressBar.style.width = `${progressWidth}%`;
        
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            performDownload();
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
        performDownload();
        toast.remove();
    });
    
    cancelBtn.addEventListener('mouseenter', () => {
        cancelBtn.style.background = 'rgba(255,255,255,0.2)';
    });
    cancelBtn.addEventListener('mouseleave', () => {
        cancelBtn.style.background = 'rgba(255,255,255,0.1)';
    });
    
    confirmBtn.addEventListener('mouseenter', () => {
        confirmBtn.style.background = '#45a8ac';
    });
    confirmBtn.addEventListener('mouseleave', () => {
        confirmBtn.style.background = '#50C9CE';
    });
}

function performDownload() {
    const link = document.createElement('a');
    link.href = 'Assets/UserGuide.pdf';
    link.download = 'BooKING_User_Guide.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('User Guide downloaded successfully!', 'success');
}

window.showDownloadConfirmationToast = showDownloadConfirmationToast;
window.performDownload = performDownload;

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

    class ProfileManager {
        constructor() {
        this.currentSection = 'profile';
        this.currentUser = null;
        this.editingAddressIndex = null;
        this.editingPaymentIndex = null;
        this.elementToDelete = null;
        this.deleteIndex = null;
        this.init();
        }
        init() {
        this.loadCurrentUser();
         this.setupNavigation();
         this.setupEventListeners();
         this.setupModalHandlers(); 
        this.updateProfileDisplay();
         this.loadOrderHistory();
         this.loadShippingAddresses();
         this.loadPaymentMethods();
            
          const cartManager = new CartManager();
          cartManager.updateCartCount();
        }

        debugUserData() {
            console.log('=== DEBUG USER DATA ===');
            console.log('Current user object:', this.currentUser);
            console.log('First name field value:', document.getElementById('first-name').value);
            console.log('Last name field value:', document.getElementById('last-name').value);
            console.log('Email field value:', document.getElementById('email').value);
            console.log('=== END DEBUG ===');
        }



        // USER-SPECIFIC STORAGE KEYS
        getUserOrdersKey() {
            return this.currentUser ? `bookingOrders_${this.currentUser.email}` : 'bookingOrders';
        }

        getUserAddressesKey() {
            return this.currentUser ? `bookingShippingInfo_${this.currentUser.email}` : 'bookingShippingInfo';
        }

        getUserPaymentMethodsKey() {
            return this.currentUser ? `bookingPaymentMethods_${this.currentUser.email}` : 'bookingPaymentMethods';
        }

        loadCurrentUser() {
            const userData = sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser');
            
            if (userData) {
                this.currentUser = JSON.parse(userData);
                this.currentUser.originalEmail = this.currentUser.email;
                console.log('Loaded user:', this.currentUser);
            } else {
                console.log('No user logged in');
                this.showEmptyStates();
            }
        }

        showEmptyStates() {
            const ordersSection = document.getElementById('orders-section');
            if (ordersSection) {
                const emptyState = ordersSection.querySelector('.empty-state');
                if (emptyState) {
                    emptyState.style.display = 'flex';
                }
                const ordersList = ordersSection.querySelector('.orders-list');
                if (ordersList) {
                    ordersList.remove();
                }
            }

            const addressesSection = document.getElementById('addresses-section');
            if (addressesSection) {
                const addressesGrid = addressesSection.querySelector('.addresses-grid');
                if (addressesGrid) {
                    const addressCards = addressesGrid.querySelectorAll('.address-card');
                    addressCards.forEach(card => card.remove());
                }
            }

            const paymentsSection = document.getElementById('payments-section');
            if (paymentsSection) {
                const paymentsGrid = paymentsSection.querySelector('.payments-grid');
                if (paymentsGrid) {
                    const paymentCards = paymentsGrid.querySelectorAll('.payment-card');
                    paymentCards.forEach(card => card.remove());
                }
            }
        }
            syncProfileToAllProducts() {
                if (!this.currentUser) return;
                
                const avatarKey = `user_avatar_${this.currentUser.email}`;
                const latestAvatar = localStorage.getItem(avatarKey);
                
                if (latestAvatar) {
                    const commentsKey = 'bookingComments';
                    const allComments = JSON.parse(localStorage.getItem(commentsKey) || '{}');
                    let needsUpdate = false;
                    
                    Object.keys(allComments).forEach(bookId => {
                        allComments[bookId].forEach(comment => {
                            if (comment.userEmail === this.currentUser.email && comment.userAvatar !== latestAvatar) {
                                comment.userAvatar = latestAvatar;
                                needsUpdate = true;
                            }
                        });
                    });
                    
                    if (needsUpdate) {
                        localStorage.setItem(commentsKey, JSON.stringify(allComments));
                        console.log('Profile picture synced across all comments');
                    }
                }
                
                const userKey = `user_${this.currentUser.email}`;
                localStorage.setItem(userKey, JSON.stringify(this.currentUser));
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            }

        updateProfileDisplay() {
            if (!this.currentUser) {
                const userNameElement = document.querySelector('.user-name');
                const userEmailElement = document.querySelector('.user-email');
                
                if (userNameElement) {
                    userNameElement.textContent = 'Welcome, Guest';
                }
                if (userEmailElement) {
                    userEmailElement.textContent = 'Please log in';
                }
                return;
            }

            const userNameElement = document.querySelector('.user-name');
            const userEmailElement = document.querySelector('.user-email');
            
            if (userNameElement) {
                userNameElement.textContent = `Welcome, ${this.currentUser.firstName || this.currentUser.name.split(' ')[0]}`;
            }
            
            if (userEmailElement) {
                userEmailElement.textContent = this.currentUser.email;
            }

            const firstNameInput = document.getElementById('first-name');
            const lastNameInput = document.getElementById('last-name');
            const emailInput = document.getElementById('email');

            if (firstNameInput) {
                firstNameInput.value = this.currentUser.firstName || this.currentUser.name.split(' ')[0] || '';
            }
            
            if (lastNameInput) {
                lastNameInput.value = this.currentUser.lastName || this.currentUser.name.split(' ').slice(1).join(' ') || '';
            }
            
            if (emailInput) {
                emailInput.value = this.currentUser.email || '';
            }

            this.loadAvatarFromStorage();
        }

        setupNavigation() {
            const navItems = document.querySelectorAll('.nav-item[data-section]');
            
            navItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const section = item.getAttribute('data-section');
                    this.showSection(section);
                    
                    navItems.forEach(nav => nav.classList.remove('active'));
                    item.classList.add('active');
                });
            });
        }

        showSection(section) {
            const sections = document.querySelectorAll('.profile-section');
            sections.forEach(sec => sec.classList.remove('active'));
            
            const targetSection = document.getElementById(`${section}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
                this.currentSection = section;
            }
        }

        setupEventListeners() {
            const saveChangesBtn = document.getElementById('saveChanges');
            const addAddressDiv = document.getElementById('addAddress');
            if (addAddressDiv && addAddressDiv.tagName === 'DIV') {
                addAddressDiv.style.cursor = 'pointer';
                addAddressDiv.addEventListener('click', this.addNewAddress.bind(this));
            }

            const addPaymentDiv = document.getElementById('addPayment');
            if (addPaymentDiv && addPaymentDiv.tagName === 'DIV') {
                addPaymentDiv.style.cursor = 'pointer';
                addPaymentDiv.addEventListener('click', this.addNewPayment.bind(this));
            }
            if (saveChangesBtn) {
                saveChangesBtn.addEventListener('click', this.saveProfileChanges.bind(this));
            }

            const changePasswordBtn = document.getElementById('changePassword');
            if (changePasswordBtn) {
                changePasswordBtn.addEventListener('click', this.changePassword.bind(this));
            }

            const addAddressBtn = document.getElementById('addAddress');
            if (addAddressBtn) {
                addAddressBtn.addEventListener('click', this.addNewAddress.bind(this));
            }

            const addPaymentBtn = document.getElementById('addPayment');
            if (addPaymentBtn) {
                addPaymentBtn.addEventListener('click', this.addNewPayment.bind(this));
            }

            const logoutBtn = document.querySelector('.logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.logoutWithToast();
                });    
            }

            document.addEventListener('click', (e) => {
                if (e.target.closest('.delete-btn')) {
                    e.stopPropagation();
                    const element = e.target.closest('.address-card, .payment-card');
                    const index = element?.querySelector('[data-index]')?.getAttribute('data-index');
                    this.handleDelete(element, index);
                }
                
                if (e.target.closest('.edit-btn')) {
                    e.stopPropagation();
                    const element = e.target.closest('.address-card, .payment-card');
                    const index = element?.querySelector('[data-index]')?.getAttribute('data-index');
                    this.handleEdit(element, index);
                }
            });

            const changeAvatarBtn = document.getElementById('changeAvatarBtn');
            const avatarInput = document.getElementById('avatarInput');
            const userAvatar = document.getElementById('userAvatar');
            
            if (changeAvatarBtn && avatarInput && userAvatar) {
                changeAvatarBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    avatarInput.click();
                });
                
                userAvatar.addEventListener('click', () => {
                    avatarInput.click();
                });
                
                avatarInput.addEventListener('change', this.handleAvatarChange.bind(this));
            }

            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    if (e.target.value.length >= 3) {
                        console.log(`Searching for: ${e.target.value}`);
                    }
                });
            }

            this.setupSettingsFunctionality();
        }

        setupSettingsFunctionality() {
            const darkModeToggle = document.getElementById('darkModeToggle');
            if (darkModeToggle) {
                const savedDarkMode = localStorage.getItem('darkModePreference');
                if (savedDarkMode === 'true') {
                    darkModeToggle.checked = true;
                    document.body.classList.add('dark-mode');
                }
                
                darkModeToggle.addEventListener('change', (e) => {
                    const isDarkMode = e.target.checked;
                    document.body.classList.toggle('dark-mode', isDarkMode);
                    localStorage.setItem('darkModePreference', isDarkMode);
                });
            }

            const languageSelect = document.getElementById('languageSelect');
            if (languageSelect) {
                const savedLanguage = localStorage.getItem('languagePreference') || 'en';
                languageSelect.value = savedLanguage;
                
                languageSelect.addEventListener('change', (e) => {
                    localStorage.setItem('languagePreference', e.target.value);
                    console.log('Language changed to:', e.target.value);
                });
            }

            const notificationToggles = [
                'orderUpdatesToggle',
                'promotionsToggle', 
                'newArrivalsToggle'
            ];
            
            notificationToggles.forEach(toggleId => {
                const toggle = document.getElementById(toggleId);
                if (toggle) {
                    const savedPref = localStorage.getItem(toggleId);
                    if (savedPref !== null) {
                        toggle.checked = savedPref === 'true';
                    }
                    
                    toggle.addEventListener('change', (e) => {
                        localStorage.setItem(toggleId, e.target.checked);
                        console.log(`${toggleId}: ${e.target.checked}`);
                    });
                }
            });
        }

        handleAvatarChange(event) {
            const file = event.target.files[0];
            if (!file) return;

            if (!file.type.startsWith('image/')) {
                showToast('Please select an image file.', 'error');
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                showToast('Image size should be less than 5MB.', 'error');
                return;
            }

            const reader = new FileReader();
            
            reader.onload = (e) => {
                const userAvatar = document.getElementById('userAvatar');
                if (userAvatar) {
                    userAvatar.style.backgroundImage = `url(${e.target.result})`;
                }
                
                if (this.currentUser) {
                    const avatarKey = `user_avatar_${this.currentUser.email}`;
                    localStorage.setItem(avatarKey, e.target.result);
                    
                }
 
                 this.syncProfileToAllProducts();
        
                  showToast('Profile picture updated successfully!', 'success');
            };
            
            reader.onerror = () => {
                showToast('Error reading the file. Please try again.', 'error');
            };
            
            reader.readAsDataURL(file);
            event.target.value = '';


        }

        loadAvatarFromStorage() {
            if (!this.currentUser) return;
            
            const avatarKey = `user_avatar_${this.currentUser.email}`;
            const savedAvatar = localStorage.getItem(avatarKey);
            
            if (savedAvatar) {
                const userAvatar = document.getElementById('userAvatar');
                if (userAvatar) {
                    userAvatar.style.backgroundImage = `url(${savedAvatar})`;
                }
            }
        }

        saveProfileChanges() {
            if (!this.currentUser) {
                showToast('No user logged in.', 'error');
                return;
            }

            const firstName = document.getElementById('first-name').value;
            const lastName = document.getElementById('last-name').value;
            const email = document.getElementById('email').value;

            if (!firstName || !lastName || !email) {
                showToast('Please fill in all fields.', 'error');
                return;
            }

            if (!this.isValidEmail(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }

            if (email !== this.currentUser.originalEmail) {
                const existingUser = localStorage.getItem(`user_${email}`);
                if (existingUser) {
                    showToast('This email is already registered. Please use a different email.', 'error');
                    return;
                }
            }

            const oldEmail = this.currentUser.email;

            if (email !== oldEmail) {
                this.migrateUserData(oldEmail, email);
            }

            this.currentUser.firstName = firstName;
            this.currentUser.lastName = lastName;
            this.currentUser.email = email;
            this.currentUser.name = `${firstName} ${lastName}`.trim();
            this.currentUser.updatedAt = new Date().toISOString();

            const newUserKey = `user_${email}`;
            localStorage.setItem(newUserKey, JSON.stringify(this.currentUser));
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser));

            this.currentUser.originalEmail = email;
            this.updateProfileDisplay();
            console.log('Profile saved:', this.currentUser);
            
            this.syncProfileToAllProducts();
    
            showToast('Profile updated successfully!', 'success');

        }

        migrateUserData(oldEmail, newEmail) {
            const oldOrdersKey = `bookingOrders_${oldEmail}`;
            const newOrdersKey = `bookingOrders_${newEmail}`;
            const oldOrders = localStorage.getItem(oldOrdersKey);
            if (oldOrders) {
                localStorage.setItem(newOrdersKey, oldOrders);
                localStorage.removeItem(oldOrdersKey);
            }

            const oldAddressesKey = `bookingShippingInfo_${oldEmail}`;
            const newAddressesKey = `bookingShippingInfo_${newEmail}`;
            const oldAddresses = localStorage.getItem(oldAddressesKey);
            if (oldAddresses) {
                localStorage.setItem(newAddressesKey, oldAddresses);
                localStorage.removeItem(oldAddressesKey);
            }

            const oldPaymentKey = `bookingPaymentMethods_${oldEmail}`;
            const newPaymentKey = `bookingPaymentMethods_${newEmail}`;
            const oldPayment = localStorage.getItem(oldPaymentKey);
            if (oldPayment) {
                localStorage.setItem(newPaymentKey, oldPayment);
                localStorage.removeItem(oldPaymentKey);
            }

            const oldAvatarKey = `user_avatar_${oldEmail}`;
            const newAvatarKey = `user_avatar_${newEmail}`;
            const oldAvatar = localStorage.getItem(oldAvatarKey);
            if (oldAvatar) {
                localStorage.setItem(newAvatarKey, oldAvatar);
                localStorage.removeItem(oldAvatarKey);
            }

            localStorage.removeItem(`user_${oldEmail}`);
        }

        isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        changePassword() {
            if (!this.currentUser) {
                showToast('No user logged in.', 'error');
                return;
            }

            this.showPasswordChangeModal();
        }

        showPasswordChangeModal() {
            const existingModals = document.querySelectorAll('.password-change-modal');
            existingModals.forEach(modal => modal.remove());
            
            const modal = document.createElement('div');
            modal.className = 'password-change-modal';
            modal.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: #2E382E;
                color: white;
                padding: 24px;
                border-radius: 12px;
                box-shadow: 0 8px 25px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: modalSlideIn 0.3s ease;
                font-family: inherit;
                width: 400px;
                border-left: 4px solid #50C9CE;
            `;
            
            modal.innerHTML = `
                <div style="margin-bottom: 16px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                        <span class="material-symbols-outlined" style="color: #50C9CE;">lock_reset</span>
                        <strong style="flex: 1;">Change Password</strong>
                    </div>
                    <p style="margin: 0; font-size: 0.9rem; color: #a3b1b1;">Enter your new password</p>
                </div>
                
                <div style="margin-bottom: 16px;">
                    <div style="position: relative; margin-bottom: 8px;">
                        <input type="password" 
                            id="newPasswordInput" 
                            placeholder="Enter new password" 
                            style="width: 100%; padding: 12px 40px 12px 12px; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; background: rgba(255,255,255,0.1); color: white; font-size: 14px;"
                            onkeyup="checkPasswordStrength(this.value)">
                        <span class="material-symbols-outlined toggle-password" 
                            style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #a3b1b1; font-size: 18px; user-select: none;">
                            visibility_off
                        </span>
                    </div>
                    <div id="passwordStrength" style="font-size: 0.75rem; color: #a3b1b1; margin-bottom: 12px;">
                        Password must be at least 8 characters
                    </div>
                    
                    <div style="position: relative;">
                        <input type="password" 
                            id="confirmPasswordInput" 
                            placeholder="Confirm new password" 
                            style="width: 100%; padding: 12px 40px 12px 12px; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; background: rgba(255,255,255,0.1); color: white; font-size: 14px;">
                        <span class="material-symbols-outlined toggle-password" 
                            style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #a3b1b1; font-size: 18px; user-select: none;">
                            visibility_off
                        </span>
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button id="cancelChange" style="
                        background: rgba(255,255,255,0.1);
                        color: white;
                        border: 1px solid rgba(255,255,255,0.3);
                        padding: 10px 20px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-weight: 500;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        transition: all 0.2s;
                        font-size: 14px;
                        white-space: nowrap;
                    ">
                        <span class="material-symbols-outlined" style="font-size: 18px;">close</span>
                        Cancel
                    </button>
                    <button id="confirmChange" style="
                        background: #50C9CE;
                        color: #2E382E;
                        border: none;
                        padding: 10px 20px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-weight: 500;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        transition: all 0.2s;
                        font-size: 14px;
                        white-space: nowrap;
                    ">
                        <span class="material-symbols-outlined" style="font-size: 18px;">check</span>
                        Change Password
                    </button>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            const newPasswordInput = document.getElementById('newPasswordInput');
            const confirmPasswordInput = document.getElementById('confirmPasswordInput');
            const cancelBtn = document.getElementById('cancelChange');
            const confirmBtn = document.getElementById('confirmChange');
            const passwordStrength = document.getElementById('passwordStrength');
            const toggleIcons = modal.querySelectorAll('.toggle-password');
            
            // Add toggle password functionality
            toggleIcons.forEach(icon => {
                icon.addEventListener('click', function() {
                    const input = this.previousElementSibling;
                    const isPassword = input.type === 'password';
                    
                    input.type = isPassword ? 'text' : 'password';
                    this.textContent = isPassword ? 'visibility' : 'visibility_off';
                    this.style.color = isPassword ? '#50C9CE' : '#a3b1b1';
                });
            });
            
            // Password strength checker
            window.checkPasswordStrength = function(password) {
                if (password.length === 0) {
                    passwordStrength.textContent = 'Password must be at least 8 characters';
                    passwordStrength.style.color = '#a3b1b1';
                } else if (password.length < 8) {
                    passwordStrength.textContent = 'Password too short (min 8 characters)';
                    passwordStrength.style.color = '#ff4444';
                } else {
                    passwordStrength.textContent = 'Password strength: Good ✓';
                    passwordStrength.style.color = '#4CAF50';
                }
            };
            
            // Cancel button
            cancelBtn.addEventListener('click', () => {
                modal.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (modal.parentNode) {
                        modal.remove();
                    }
                }, 300);
                showToast('Password change cancelled.', 'error');
            });
            
            // Confirm button
            confirmBtn.addEventListener('click', () => {
                const newPassword = newPasswordInput.value;
                const confirmPassword = confirmPasswordInput.value;
                
                if (!newPassword) {
                    showToast('Please enter a new password.', 'error');
                    return;
                }
                
                if (newPassword.length < 8) {
                    showToast('Password must be at least 8 characters long.', 'error');
                    return;
                }
                
                if (newPassword !== confirmPassword) {
                    showToast('Passwords do not match.', 'error');
                    return;
                }
                
                // Update the password
                this.currentUser.password = newPassword;
                const userKey = `user_${this.currentUser.email}`;
                localStorage.setItem(userKey, JSON.stringify(this.currentUser));
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                
                modal.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (modal.parentNode) {
                        modal.remove();
                    }
                }, 300);
                
                showToast('Password changed successfully!', 'success');
            });
            
            // Hover effects
            cancelBtn.addEventListener('mouseenter', () => {
                cancelBtn.style.background = 'rgba(255,255,255,0.2)';
            });
            cancelBtn.addEventListener('mouseleave', () => {
                cancelBtn.style.background = 'rgba(255,255,255,0.1)';
            });
            
            confirmBtn.addEventListener('mouseenter', () => {
                confirmBtn.style.background = '#45a8ac';
            });
            confirmBtn.addEventListener('mouseleave', () => {
                confirmBtn.style.background = '#50C9CE';
            });
            
            // Enter key support
            newPasswordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    confirmBtn.click();
                }
            });
            
            confirmPasswordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    confirmBtn.click();
                }
            });
            
            // Focus first input
            setTimeout(() => {
                newPasswordInput.focus();
            }, 100);
        }

        logoutWithToast() {
            let countdown = 3;
            
            const toast = document.createElement('div');
            toast.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #50C9CE;
                color: #000;
                padding: 16px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                animation: slideInRight 0.3s ease;
                font-family: inherit;
                max-width: 300px;
                font-weight: 600;
            `;
            
            toast.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="material-symbols-outlined">logout</span>
                    <span>Logging out in <span id="logoutCountdown">${countdown}</span> seconds...</span>
                </div>
            `;
            
            document.body.appendChild(toast);

            const countdownInterval = setInterval(() => {
                countdown--;
                const countdownElement = document.getElementById('logoutCountdown');
                if (countdownElement) {
                    countdownElement.textContent = countdown;
                }
                
                if (countdown <= 0) {
                    clearInterval(countdownInterval);
                    this.performLogout();
                    toast.remove();
                }
            }, 1000);
        }

        performLogout() {
            localStorage.removeItem('currentUser');
            sessionStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }

        loadOrderHistory() {
            if (!this.currentUser) return;

            const orders = this.getOrders();
            const ordersSection = document.getElementById('orders-section');
            if (!ordersSection) return;

           
            if (orders.length > 0) {
                const emptyState = ordersSection.querySelector('.empty-state');
                if (emptyState) {
                    emptyState.style.display = 'none';
                }

                const ordersList = document.createElement('div');
                ordersList.className = 'orders-list';
                
                orders.forEach(order => {
                    const orderElement = this.createOrderElement(order);
                    ordersList.appendChild(orderElement);
                });

                const existingList = ordersSection.querySelector('.orders-list');
                if (existingList) {
                    existingList.remove();
                }
                ordersSection.appendChild(ordersList);
            }
        }

        getOrders() {
            if (!this.currentUser) return [];
            
            const ordersKey = `bookingOrders_${this.currentUser.email}`;
            const orders = localStorage.getItem(ordersKey);
            
            if (orders) {
                return JSON.parse(orders);
            }
            
            const guestOrders = localStorage.getItem('guestOrders');
            return guestOrders ? JSON.parse(guestOrders) : [];
        }

        createOrderElement(order) {
            const orderElement = document.createElement('div');
            orderElement.className = 'order-card';
            
            const orderDate = order.orderDate ? new Date(order.orderDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }) : 'Date not available';

            orderElement.innerHTML = `
                <div class="order-header">
                    <div class="order-info">
                        <h3 class="order-number">${order.orderNumber || 'Order #' + (order.id || 'N/A')}</h3>
                        <p class="order-date">Placed on ${orderDate}</p>
                    </div>
                    <div class="order-total">₱${order.total ? order.total.toFixed(2) : '0.00'}</div>
                </div>
                <div class="order-items">
                    ${order.items ? order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.title}" class="item-image">
                            <div class="item-details">
                                <p class="item-title">${item.title}</p>
                                <p class="item-author">by ${item.author}</p>
                                <p class="item-quantity">Qty: ${item.quantity}</p>
                            </div>
                            <div class="item-price">₱${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                    `).join('') : '<p>No items found</p>'}
                </div>
                <div class="order-footer">
                    <span class="order-status">Completed</span>
                    <button class="btn-secondary view-order-btn">View Details</button>
                </div>
            `;

            const viewBtn = orderElement.querySelector('.view-order-btn');
            viewBtn.addEventListener('click', () => this.viewOrderDetails(order));

            return orderElement;
        }

        viewOrderDetails(order) {
            const itemCount = order.items ? order.items.length : 0;
            const total = order.total ? order.total.toFixed(2) : '0.00';
            showToast(`Order: ${order.orderNumber}\nTotal: ₱${total}\nItems: ${itemCount}`, 'success');
        }

       loadShippingAddresses() {
    if (!this.currentUser) return;

    const addresses = this.getShippingAddresses();
    const addressesGrid = document.querySelector('.addresses-grid');
    if (!addressesGrid) return;

    const existingCards = addressesGrid.querySelectorAll('.address-card');
    existingCards.forEach(card => card.remove());

    addresses.forEach((address, index) => {
        const addressCard = this.createAddressCard(address, index);
        addressesGrid.insertBefore(addressCard, addressesGrid.querySelector('.add-card'));
    });
}

createAddressCard(address, index) {
    const addressCard = document.createElement('div');
    addressCard.className = 'address-card';
    addressCard.innerHTML = `
        <div class="address-content">
            <p class="address-label">${address.label || 'Shipping Address'}</p>
            <p class="address-details">
                ${address.fullName}<br>
                ${address.address}<br>
                ${address.city}, ${address.state} ${address.zip}
            </p>
        </div>
        <div class="address-actions">
            <button class="action-btn edit-btn" data-index="${index}">
                <span class="material-symbols-outlined">edit</span>
            </button>
            <button class="action-btn delete-btn" data-index="${index}">
                <span class="material-symbols-outlined">delete</span>
            </button>
        </div>
    `;

    return addressCard;
}

getShippingAddresses() {
    const addressesKey = this.getUserAddressesKey();
    const addresses = localStorage.getItem(addressesKey);
    if (addresses) {
        const address = JSON.parse(addresses);
        return [{
            ...address,
            label: address.label || 'Primary Address'
        }];
    }
    return [];
}

addNewAddress() {
    if (!this.currentUser) {
        showToast('Please log in to add an address.', 'error');
        return;
    }

    document.getElementById('addressForm').reset();
    document.getElementById('addressModalTitle').textContent = 'Add Shipping Address';
    this.editingAddressIndex = null;
    
    const addressModal = new bootstrap.Modal(document.getElementById('addressModal'));
    addressModal.show();
}

loadPaymentMethods() {
    if (!this.currentUser) return;

    const paymentMethods = this.getPaymentMethods();
    const paymentsGrid = document.querySelector('.payments-grid');
    if (!paymentsGrid) return;

    const existingCards = paymentsGrid.querySelectorAll('.payment-card');
    existingCards.forEach(card => card.remove());

    paymentMethods.forEach((payment, index) => {
        const paymentCard = this.createPaymentCard(payment, index);
        paymentsGrid.insertBefore(paymentCard, paymentsGrid.querySelector('.add-card'));
    });
}

createPaymentCard(payment, index) {
    const paymentCard = document.createElement('div');
    paymentCard.className = 'payment-card';
    
    let cardLogo = '';
    let cardLabel = '';
    
    if (payment.type === 'credit_card') {
        cardLogo = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPiawsVwpBpr5V1J139TntonXQf9ZzkR2Dm-bFHlv3wMF2cqpPaROGEBRSNKYC1lWdfnH045SgBQSz9tVCvb_amStihGOz6bMgwHvLjt9MP9al8jJ6QaSj-7rATbTPDemePZ2RQqTsRm1pn5HXfrxmKxEiJHBS5UGwRav3JHE2n56KOc6DKT3qUX2npiNlKASEl5u7winpg9N6_aR1dxeruG6fqnG4saybaV8ED525PHWByhtybi-DUfEFgQxLZ99RIIGazb0uu12I';
        cardLabel = `Visa ending in ${payment.lastFour}`;
    }

    paymentCard.innerHTML = `
        <div class="payment-content">
            <img src="${cardLogo}" alt="Visa" class="card-logo">
            <div class="card-details">
                <p class="card-label">${cardLabel}</p>
                <p class="card-expiry">${payment.expiry || 'Expires 12/2025'}</p>
            </div>
        </div>
        <div class="payment-actions">
            <button class="action-btn edit-btn" data-index="${index}">
                <span class="material-symbols-outlined">edit</span>
            </button>
            <button class="action-btn delete-btn" data-index="${index}">
                <span class="material-symbols-outlined">delete</span>
            </button>
        </div>
    `;

    return paymentCard;
}

getPaymentMethods() {
    const paymentKey = this.getUserPaymentMethodsKey();
    const savedPayment = localStorage.getItem(paymentKey);
    if (savedPayment) {
        const payment = JSON.parse(savedPayment);
        return [payment];
    }
    return [];
}

addNewPayment() {
    if (!this.currentUser) {
        showToast('Please log in to add a payment method.', 'error');
        return;
    }

    document.getElementById('paymentForm').reset();
    document.getElementById('paymentModalTitle').textContent = 'Add Payment Method';
    this.editingPaymentIndex = null;
    
    const paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
    paymentModal.show();
}

handleDelete(element, index) {
    this.elementToDelete = element;
    this.deleteIndex = index;
    
    const deleteModalTitle = document.getElementById('deleteModalTitle');
    if (element.classList.contains('address-card')) {
        deleteModalTitle.textContent = 'Delete Address';
    } else if (element.classList.contains('payment-card')) {
        deleteModalTitle.textContent = 'Delete Payment Method';
    } else {
        deleteModalTitle.textContent = 'Confirm Deletion';
    }
    
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    deleteModal.show();
}

handleEdit(element, index) {
    if (element.classList.contains('address-card')) {
        this.editAddress(index);
    } else if (element.classList.contains('payment-card')) {
        this.editPayment(index);
    }
}

editAddress(index) {
    const addresses = this.getShippingAddresses();
    if (addresses[index]) {
        const address = addresses[index];
        
        document.getElementById('addressFullName').value = address.fullName || '';
        document.getElementById('addressStreet').value = address.address || '';
        document.getElementById('addressCity').value = address.city || '';
        document.getElementById('addressState').value = address.state || '';
        document.getElementById('addressZip').value = address.zip || '';
        document.getElementById('addressLabel').value = address.label || 'Home';
        
        document.getElementById('addressModalTitle').textContent = 'Edit Shipping Address';
        this.editingAddressIndex = index;
        
        const addressModal = new bootstrap.Modal(document.getElementById('addressModal'));
        addressModal.show();
    }
}

editPayment(index) {
    const payments = this.getPaymentMethods();
    if (payments[index]) {
        const payment = payments[index];
        
        document.getElementById('cardNumber').value = payment.cardNumber || '';
        document.getElementById('cardExpiry').value = payment.expiry || '';
        document.getElementById('cardCVV').value = payment.cvv || '';
        document.getElementById('cardName').value = payment.nameOnCard || '';
        document.getElementById('saveCardDefault').checked = payment.isDefault || false;
        
        document.getElementById('paymentModalTitle').textContent = 'Edit Payment Method';
        this.editingPaymentIndex = index;
        
        const paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
        paymentModal.show();
    }
}

setupModalHandlers() {
    console.log('Setting up modal handlers...');

    console.log('Save address button:', document.getElementById('saveAddressBtn'));
    console.log('Save payment button:', document.getElementById('savePaymentBtn'));
    console.log('Confirm delete button:', document.getElementById('confirmDeleteBtn'));
    

    
    if (document.getElementById('saveAddressBtn')) {
        document.getElementById('saveAddressBtn').addEventListener('click', this.saveAddress.bind(this));
        console.log('Address handler attached');
    }
    
    if (document.getElementById('savePaymentBtn')) {
        document.getElementById('savePaymentBtn').addEventListener('click', this.savePayment.bind(this));
        console.log('Payment handler attached');
    }
    
    if (document.getElementById('confirmDeleteBtn')) {
        document.getElementById('confirmDeleteBtn').addEventListener('click', this.confirmDelete.bind(this));
        console.log('Delete handler attached');
    }
    
    if (document.getElementById('cardNumber')) {
        document.getElementById('cardNumber').addEventListener('input', this.formatCardNumber.bind(this));
    }
    if (document.getElementById('cardExpiry')) {
        document.getElementById('cardExpiry').addEventListener('input', this.formatExpiryDate.bind(this));
    }
    if (document.getElementById('cardCVV')) {
        document.getElementById('cardCVV').addEventListener('input', this.formatCVV.bind(this));
    }
}

saveAddress() {
    const formData = {
        fullName: document.getElementById('addressFullName').value,
        address: document.getElementById('addressStreet').value,
        city: document.getElementById('addressCity').value,
        state: document.getElementById('addressState').value,
        zip: document.getElementById('addressZip').value,
        label: document.getElementById('addressLabel').value
    };

    if (!formData.fullName || !formData.address || !formData.city || !formData.state || !formData.zip) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }

    const addressesKey = this.getUserAddressesKey();
    
    if (this.editingAddressIndex !== null) {
        localStorage.setItem(addressesKey, JSON.stringify(formData));
        showToast('Address updated successfully!', 'success');
    } else {
        localStorage.setItem(addressesKey, JSON.stringify(formData));
        showToast('Address added successfully!', 'success');
    }

    bootstrap.Modal.getInstance(document.getElementById('addressModal')).hide();
    this.loadShippingAddresses();
}

savePayment() {
    const formData = {
        type: 'credit_card',
        cardNumber: document.getElementById('cardNumber').value.replace(/\s/g, ''),
        expiry: document.getElementById('cardExpiry').value,
        cvv: document.getElementById('cardCVV').value,
        nameOnCard: document.getElementById('cardName').value,
        lastFour: document.getElementById('cardNumber').value.replace(/\s/g, '').slice(-4),
        isDefault: document.getElementById('saveCardDefault').checked
    };

    if (!formData.cardNumber || !formData.expiry || !formData.cvv || !formData.nameOnCard) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }

    if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        showToast('Please enter a valid 16-digit card number.', 'error');
        return;
    }

    if (formData.cvv.length !== 3) {
        showToast('Please enter a valid 3-digit CVV.', 'error');
        return;
    }

    const paymentKey = this.getUserPaymentMethodsKey();
    localStorage.setItem(paymentKey, JSON.stringify(formData));
    
    bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();
    this.loadPaymentMethods();
    showToast('Payment method saved successfully!', 'success');
}

confirmDelete() {
    if (this.elementToDelete) {
        if (this.elementToDelete.classList.contains('address-card')) {
            const addressesKey = this.getUserAddressesKey();
            localStorage.removeItem(addressesKey);
            showToast('Address deleted successfully!', 'success'); // CHANGED
        } else if (this.elementToDelete.classList.contains('payment-card')) {
            const paymentKey = this.getUserPaymentMethodsKey();
            localStorage.removeItem(paymentKey);
            showToast('Payment method deleted successfully!', 'success'); // CHANGED
        }
        
        this.elementToDelete.remove();
    }
    
    bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
    this.elementToDelete = null;
    this.deleteIndex = null;
}

formatCardNumber(event) {
    let value = event.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ');
    if (formattedValue) {
        event.target.value = formattedValue;
    }
}

formatExpiryDate(event) {
    let value = event.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (value.length >= 2) {
        event.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
}

formatCVV(event) {
    event.target.value = event.target.value.replace(/[^0-9]/gi, '');
}
}

const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes modalSlideIn {
        from {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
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

new ProfileManager();
console.log('Profile page loaded successfully');

});