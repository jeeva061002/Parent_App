document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentUser = {
        name: '',
        email: ''
    };

    // DOM Elements - Screens
    const signupScreen = document.getElementById('signup-screen');
    const otpScreen = document.getElementById('otp-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');

    // DOM Elements - Signup
    const signupForm = document.getElementById('signup-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const btnSendOtp = document.getElementById('btn-send-otp');
    const signupError = document.getElementById('signup-error');

    // DOM Elements - OTP
    const otpForm = document.getElementById('otp-form');
    const displayEmail = document.getElementById('display-email');
    const otpDigits = document.querySelectorAll('.otp-digit');
    const btnVerifyOtp = document.getElementById('btn-verify-otp');
    const otpError = document.getElementById('otp-error');
    const btnBackToSignup = document.getElementById('btn-back-to-signup');
    const btnResendOtp = document.getElementById('btn-resend-otp');

    // DOM Elements - Dashboard
    const userInitial = document.getElementById('user-initial');
    const userNameDisplay = document.getElementById('user-name');
    const userEmailDash = document.getElementById('user-email-dash');
    const btnLogout = document.getElementById('btn-logout');

    // Check if already logged in
    const token = localStorage.getItem('token');
    if (token) {
        fetchProfile(token);
    }

    // --- Navigation Helpers ---
    function showScreen(screenToShow, screenToHide, direction = 'forward') {
        if (direction === 'forward') {
            screenToHide.classList.remove('active');
            screenToHide.classList.add('slide-left');
            screenToShow.classList.remove('slide-left');
            screenToShow.classList.add('active');
        } else {
            screenToHide.classList.remove('active');
            screenToShow.classList.remove('slide-left');
            screenToShow.classList.add('active');
        }
    }

    function setLoading(btnElement, isLoading) {
        const textSpan = btnElement.querySelector('.btn-text');
        const loaderSpan = btnElement.querySelector('.loader');
        
        if (isLoading) {
            btnElement.disabled = true;
            textSpan.classList.add('hidden');
            loaderSpan.classList.remove('hidden');
        } else {
            btnElement.disabled = false;
            textSpan.classList.remove('hidden');
            loaderSpan.classList.add('hidden');
        }
    }

    // --- Event Listeners ---

    // 1. Submit Signup (Send OTP)
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        signupError.textContent = '';
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        
        if (!name || !email) return;

        setLoading(btnSendOtp, true);

        try {
            const response = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (data.success) {
                currentUser.name = name;
                currentUser.email = email;
                displayEmail.textContent = email;
                showScreen(otpScreen, signupScreen, 'forward');
                otpDigits[0].focus();

                // TEST MODE: Display OTP on the mobile screen
                if (data.testOtp) {
                    setTimeout(() => {
                        alert(`TEST MODE OTP:\nYour OTP is ${data.testOtp}`);
                    }, 500);
                }
            } else {
                signupError.textContent = data.message || 'Failed to send OTP.';
            }
        } catch (error) {
            signupError.textContent = 'Network error. Please try again.';
        } finally {
            setLoading(btnSendOtp, false);
        }
    });

    // 2. OTP Input Logic (Auto-focus next input)
    otpDigits.forEach((digit, index) => {
        digit.addEventListener('input', (e) => {
            if (e.target.value && index < otpDigits.length - 1) {
                otpDigits[index + 1].focus();
            }
        });

        digit.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                otpDigits[index - 1].focus();
            }
        });
    });

    // 3. Submit OTP (Verify)
    otpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        otpError.textContent = '';

        let otp = '';
        otpDigits.forEach(d => otp += d.value);

        if (otp.length !== 6) {
            otpError.textContent = 'Please enter a 6-digit code.';
            return;
        }

        setLoading(btnVerifyOtp, true);

        try {
            const response = await fetch('/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: currentUser.name,
                    email: currentUser.email,
                    otp
                })
            });

            const data = await response.json();

            if (data.success) {
                // Save token
                localStorage.setItem('token', data.token);
                // Setup Dashboard
                setupDashboard(data.user);
                // Navigate
                showScreen(dashboardScreen, otpScreen, 'forward');
            } else {
                otpError.textContent = data.message || 'Invalid OTP.';
                // Clear OTP inputs on failure
                otpDigits.forEach(d => d.value = '');
                otpDigits[0].focus();
            }
        } catch (error) {
            otpError.textContent = 'Network error. Please try again.';
        } finally {
            setLoading(btnVerifyOtp, false);
        }
    });

    // 4. Back button from OTP to Signup
    btnBackToSignup.addEventListener('click', () => {
        showScreen(signupScreen, otpScreen, 'backward');
        otpDigits.forEach(d => d.value = '');
        otpError.textContent = '';
    });

    // 5. Resend OTP
    btnResendOtp.addEventListener('click', async () => {
        const originalText = btnResendOtp.textContent;
        btnResendOtp.textContent = 'Sending...';
        btnResendOtp.disabled = true;

        try {
            const response = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: currentUser.email })
            });
            const data = await response.json();
            
            if(data.success) {
                btnResendOtp.textContent = 'Sent!';
                setTimeout(() => {
                    btnResendOtp.textContent = 'Resend';
                    btnResendOtp.disabled = false;
                }, 3000);
                
                // TEST MODE: Display OTP on the mobile screen
                if (data.testOtp) {
                    setTimeout(() => {
                        alert(`TEST MODE OTP:\nYour Resent OTP is ${data.testOtp}`);
                    }, 500);
                }
            } else {
                otpError.textContent = data.message;
                btnResendOtp.textContent = originalText;
                btnResendOtp.disabled = false;
            }
        } catch (error) {
            otpError.textContent = 'Failed to resend.';
            btnResendOtp.textContent = originalText;
            btnResendOtp.disabled = false;
        }
    });

    // 6. Logout
    btnLogout.addEventListener('click', () => {
        localStorage.removeItem('token');
        
        // Reset forms
        signupForm.reset();
        otpDigits.forEach(d => d.value = '');
        
        // Reset state
        currentUser = { name: '', email: '' };
        
        // Hide all screens, show signup
        dashboardScreen.classList.remove('active');
        otpScreen.classList.remove('active');
        signupScreen.classList.remove('slide-left');
        signupScreen.classList.add('active');
    });

    // --- Helper Functions ---

    function setupDashboard(user) {
        if (!user) return;
        userNameDisplay.textContent = user.name;
        userEmailDash.textContent = user.email;
        
        // Create initial
        let initials = '?';
        if (user.name) {
            const parts = user.name.split(' ');
            if (parts.length > 1) {
                initials = parts[0][0] + parts[1][0];
            } else {
                initials = parts[0][0];
            }
        }
        userInitial.textContent = initials.toUpperCase();
    }

    async function fetchProfile(token) {
        try {
            const response = await fetch('/api/auth/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (response.ok) {
                const user = await response.json();
                setupDashboard(user);
                // Hide signup, show dashboard directly
                signupScreen.classList.remove('active');
                dashboardScreen.classList.add('active');
            } else {
                // Token invalid
                localStorage.removeItem('token');
            }
        } catch (error) {
            console.error('Profile fetch error', error);
        }
    }
});
