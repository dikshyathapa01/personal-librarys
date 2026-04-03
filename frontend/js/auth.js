// Authentication Logic

document.addEventListener('DOMContentLoaded', () => {
    // Tab switching
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const switchForms = document.querySelectorAll('.switch-form');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const formType = btn.dataset.form;
            switchAuthForm(formType);
        });
    });

    switchForms.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const formType = link.dataset.form;
            switchAuthForm(formType);
        });
    });

    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Check if user is already logged in
    if (api.getToken()) {
        redirectToDashboard();
    }
});

function switchAuthForm(formType) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    // Remove active from all toggle buttons
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected form
    const form = document.querySelector(`[data-form="${formType}"]`);
    if (form) {
        form.classList.add('active');
        const btn = document.querySelector(`.toggle-btn[data-form="${formType}"]`);
        if (btn) btn.classList.add('active');
    }

    // Clear message
    clearAuthMessage();
}

async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await api.login(email, password);
        
        if (response.token) {
            api.setToken(response.token);
            localStorage.setItem('userId', response.id);
            localStorage.setItem('userName', response.name);
            
            showAuthMessage('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                redirectToDashboard();
            }, 1500);
        } else {
            showAuthMessage('Login failed. Please check your credentials.', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showAuthMessage(error.message || 'Login failed. Please try again.', 'error');
    }
}

async function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone_number = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;

    // Validation
    if (!name || !email || !phone_number || !password) {
        showAuthMessage('All fields are required.', 'error');
        return;
    }

    if (password.length < 6) {
        showAuthMessage('Password must be at least 6 characters.', 'error');
        return;
    }

    try {
        const response = await api.signup(name, email, password, phone_number);
        
        if (response.id) {
            showAuthMessage('Account created successfully! Please login.', 'success');
            setTimeout(() => {
                document.getElementById('signupEmail').value = email;
                document.getElementById('signupPassword').value = '';
                switchAuthForm('login');
                document.getElementById('loginEmail').value = email;
            }, 1500);
        } else {
            showAuthMessage('Signup failed. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showAuthMessage(error.message || 'Signup failed. Please try again.', 'error');
    }
}

function showAuthMessage(message, type) {
    const msgElement = document.getElementById('authMessage');
    msgElement.textContent = message;
    msgElement.className = `auth-message ${type}`;
}

function clearAuthMessage() {
    const msgElement = document.getElementById('authMessage');
    msgElement.textContent = '';
    msgElement.className = 'auth-message';
}

function redirectToDashboard() {
    // Check if we're already on the dashboard
    if (!window.location.pathname.includes('dashboard')) {
        window.location.href = 'pages/dashboard.html';
    }
}

// Logout function
function logout() {
    api.clearToken();
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    window.location.href = '../index.html';
}
