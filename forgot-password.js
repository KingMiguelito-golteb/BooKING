document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('backgroundAudio');
    const muteToggle = document.getElementById('muteToggle');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (audio) {
            audio.volume = 0.9; 
            volumeSlider.value = 90;
            updateMuteButton();

        volumeSlider.addEventListener('input', function() {
            audio.volume = this.value / 100;
            updateMuteButton();
        });
        
        muteToggle.addEventListener('click', function() {
            audio.muted = !audio.muted;
            updateMuteButton();
        });
        
        function updateMuteButton() {
            if (audio.muted || audio.volume === 0) {
                muteToggle.textContent = '🔇';
                muteToggle.title = 'Unmute audio';
            } else {
                muteToggle.textContent = '🔊';
                muteToggle.title = 'Mute audio';
            }
        }
        
        let audioStarted = false;
        
        function startAudio() {
            if (!audioStarted) {
                audio.play().catch(e => {
                    console.log('Audio auto-play prevented:', e);
                });
                audioStarted = true;
                document.removeEventListener('click', startAudio);
                document.removeEventListener('keydown', startAudio);
                document.removeEventListener('touchstart', startAudio);
            }
        }
        
        document.addEventListener('click', startAudio);
        document.addEventListener('keydown', startAudio);
        document.addEventListener('touchstart', startAudio);
        
        updateMuteButton();
    } // <-- THIS WAS THE MISSING CLOSING BRACKET!

    const forgotForm = document.getElementById('forgotForm');
    
    if (forgotForm) {
        forgotForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            
            if (!email) {
                showToast('Please enter your email address.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }
            
            resetPassword(email);
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function resetPassword(email) {
        const userKey = `user_${email}`;
        const userData = localStorage.getItem(userKey);
        
        if (!userData) {
            showToast('No account found with this email address.', 'error');
            return;
        }
        
        showPasswordResetForm(email);
    }
    
function showPasswordResetForm(email) {
    const existingForms = document.querySelectorAll('.password-reset-toast');
    existingForms.forEach(form => form.remove());
    
    const resetToast = document.createElement('div');
    resetToast.className = 'password-reset-toast';
    resetToast.style.cssText = `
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
        width: 350px;
        border-left: 4px solid #50C9CE;
    `;
    
    resetToast.innerHTML = `
        <div style="margin-bottom: 16px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="material-symbols-outlined" style="color: #50C9CE;">lock_reset</span>
                <strong style="flex: 1;">Reset Password</strong>
            </div>
            <p style="margin: 0; font-size: 0.9rem; color: #a3b1b1;">Enter your new password for ${email}</p>
        </div>
        
        <div style="margin-bottom: 16px;">
            <div style="position: relative; margin-bottom: 8px;">
                <input type="password" 
                       id="newPasswordInput" 
                       placeholder="Enter new password" 
                       style="width: 100%; padding: 12px 40px 12px 12px; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; background: rgba(255,255,255,0.1); color: white; font-size: 14px;">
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
        
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="cancelReset" style="
                background: rgba(255,255,255,0.1);
                color: white;
                border: 1px solid rgba(255,255,255,0.3);
                padding: 10px 16px;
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
            <button id="confirmReset" style="
                background: #50C9CE;
                color: #2E382E;
                border: none;
                padding: 10px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                display: flex;
                align-items: center;
                gap: 6px;
                transition: all 0.2s;
            ">
                <span class="material-symbols-outlined" style="font-size: 18px;">check</span>
                Reset Password
            </button>
        </div>
    `;
    
    document.body.appendChild(resetToast);
    
    const newPasswordInput = document.getElementById('newPasswordInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const cancelBtn = document.getElementById('cancelReset');
    const confirmBtn = document.getElementById('confirmReset');
    const passwordStrength = document.getElementById('passwordStrength');
    const toggleIcons = resetToast.querySelectorAll('.toggle-password');
    
    toggleIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const isPassword = input.type === 'password';
            
            input.type = isPassword ? 'text' : 'password';
            this.textContent = isPassword ? 'visibility' : 'visibility_off';
            this.style.color = isPassword ? '#50C9CE' : '#a3b1b1';
        });
    });
    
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
    
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
    
    cancelBtn.addEventListener('click', () => {
        resetToast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (resetToast.parentNode) {
                resetToast.remove();
            }
        }, 300);
        showToast('Password reset cancelled.', 'error');
    });
    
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
        
        const userKey = `user_${email}`;
        const user = JSON.parse(localStorage.getItem(userKey));
        user.password = newPassword;
        localStorage.setItem(userKey, JSON.stringify(user));
        
        resetToast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (resetToast.parentNode) {
                resetToast.remove();
            }
        }, 300);
        
        showToast('Password updated successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
    
    // Rest of your existing event listeners...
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
    
    setTimeout(() => {
        newPasswordInput.focus();
    }, 100);
}
    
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
});