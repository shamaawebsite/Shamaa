
document.addEventListener('DOMContentLoaded', async () => {
    const API_BASE = window.location.origin;

    // Check existing login session
    try {
        const response = await fetch(`${API_BASE}/profile`, {
            credentials: 'include'
        });

        if (response.ok) {
            const user = await response.json();
            const profile = document.getElementById('profile-section');
            const loginButton = document.getElementById('login-button');

            if (profile) profile.style.display = 'block';
            if (loginButton) loginButton.style.display = 'none';
        }
    } catch (error) {
        console.error('Profile check failed:', error);
    }

    // LOGIN
    const loginForm = document.getElementById('login-form');

    loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const phone = document.getElementById('login-phone').value;
        const password = document.getElementById('login-password').value;
        const button = loginForm.querySelector('button[type="submit"]');

        button.disabled = true;

        try {
            const response = await fetch(`${API_BASE}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ phone, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || 'Login failed');
                return;
            }

            window.location.replace(data.redirect || '/');

        } catch (error) {
            console.error('Login error:', error);
            alert('Unable to connect. Please try again.');
        } finally {
            button.disabled = false;
        }
    });

    // SIGNUP
    const signupForm = document.getElementById('signup-form');

    signupForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const button = signupForm.querySelector('button[type="submit"]');
        button.disabled = true;

        try {
            const response = await fetch(`${API_BASE}/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    phone: document.getElementById('number').value,
                    password: document.getElementById('password').value,
                    address: document.getElementById('address').value
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || 'Signup failed');
                return;
            }

            window.location.replace(data.redirect || '/');

        } catch (error) {
            console.error('Signup error:', error);
            alert('Unable to connect. Please try again.');
        } finally {
            button.disabled = false;
        }
    });

    // SWITCH FORMS
    document.getElementById('toggle-to-signup')?.addEventListener('click', e => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    });

    document.getElementById('toggle-to-login')?.addEventListener('click', e => {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    });
});
