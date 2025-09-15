// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Form Toggle Function
function toggleForm() {
    const formContainer = document.getElementById('form-container');
    if (formContainer) {
        formContainer.classList.toggle('active');
        
        if (formContainer.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            // Reset form when opening
            const form = formContainer.querySelector('form');
            if (form) form.reset();
        } else {
            document.body.style.overflow = 'auto';
        }
    }
}

// Close form when clicking outside
document.addEventListener('click', (e) => {
    const formContainer = document.getElementById('form-container');
    if (formContainer && e.target === formContainer) {
        toggleForm();
    }
});

// Escape key to close form
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const formContainer = document.getElementById('form-container');
        if (formContainer && formContainer.classList.contains('active')) {
            toggleForm();
        }
    }
});

// Local Storage Helper Functions
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Generate unique ID
function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

// Update home page stats
function updateHomeStats() {
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        const musicos = getFromStorage('musicos');
        const musicas = getFromStorage('musicas');
        const discos = getFromStorage('discos');
        const instrumentos = getFromStorage('instrumentos');

        const musicosCount = document.getElementById('musicos-count');
        const musicasCount = document.getElementById('musicas-count');
        const discosCount = document.getElementById('discos-count');
        const instrumentosCount = document.getElementById('instrumentos-count');

        if (musicosCount) musicosCount.textContent = musicos.length;
        if (musicasCount) musicasCount.textContent = musicas.length;
        if (discosCount) discosCount.textContent = discos.length;
        if (instrumentosCount) instrumentosCount.textContent = instrumentos.length;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateHomeStats);

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Format phone number
function formatPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11) {
        return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleaned.length === 10) {
        return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone;
}

// Format CEP
function formatCEP(cep) {
    const cleaned = cep.replace(/\D/g, '');
    if (cleaned.length === 8) {
        return cleaned.replace(/(\d{5})(\d{3})/, '$1-$2');
    }
    return cep;
}