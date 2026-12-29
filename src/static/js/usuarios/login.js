const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorDiv = document.getElementById('error-message');
const guestLoginBtn = document.getElementById('guestLoginBtn');

const GUEST_CREDENTIALS = {
    email: 'invitado@a.com',
    password: '12345678'
};

async function submitLogin(email, password) {
    errorDiv.classList.add('hidden');
    errorDiv.textContent = '';

    try {
        const response = await fetch('/api/autenticacion/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (response.ok) {
            window.location.href = '/';
        } else {
            errorDiv.textContent = result.detail || 'Error al iniciar sesión';
            errorDiv.classList.remove('hidden');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error de conexión con el servidor');
    }
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitLogin(emailInput.value, passwordInput.value);
});

guestLoginBtn?.addEventListener('click', async () => {
    emailInput.value = GUEST_CREDENTIALS.email;
    passwordInput.value = GUEST_CREDENTIALS.password;
    await submitLogin(GUEST_CREDENTIALS.email, GUEST_CREDENTIALS.password);
});