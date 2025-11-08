// Menú móvil
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // Cambiar icono del botón
        const icon = mobileMenuBtn.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Smooth scrolling para los enlaces de navegación
document.querySelectorAll('nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil después de hacer clic
                if (mainNav && mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });
});

// Ocultar/mostrar header al hacer scroll
let lastScrollY = window.scrollY;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
        header.classList.add('hidden');
    } else {
        header.classList.remove('hidden');
    }
    lastScrollY = window.scrollY;
});

// Crear números 2026 en el fondo
function createBackgroundNumbers() {
    const backgroundNumbers = document.getElementById('backgroundNumbers');
    const numbersCount = 30;
    
    for (let i = 0; i < numbersCount; i++) {
        const number = document.createElement('div');
        number.className = 'number';
        number.textContent = '2026';
        
        // Posición aleatoria
        const left = Math.random() * 100;
        number.style.left = `${left}%`;
        
        // Retraso aleatorio para la animación
        const delay = Math.random() * 20;
        number.style.animationDelay = `${delay}s`;
        
        // Duración aleatoria para la animación
        const duration = 15 + Math.random() * 15;
        number.style.animationDuration = `${duration}s`;
        
        backgroundNumbers.appendChild(number);
    }
}

// Inicializar cuando la página cargue
document.addEventListener('DOMContentLoaded', function() {
    createBackgroundNumbers();
    console.log('Página del Centro de Estudiantes 2026 cargada correctamente');
});