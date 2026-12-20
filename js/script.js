const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const menuBtn = document.querySelector('#menu-btn');

// Menú móvil
menuBtn.addEventListener('click', () => {
    const open = navbar.classList.toggle('active');
    menuBtn.classList.toggle('fa-bars', !open);
    menuBtn.classList.toggle('fa-times', open);
});

function closeMenu() {
    navbar.classList.remove('active');
    menuBtn.classList.add('fa-bars');
    menuBtn.classList.remove('fa-times');
}

// Cerrar el menú al elegir una opción
navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// Header cambia al hacer scroll y se cierra el menú
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    closeMenu();
}, { passive: true });

// Aparición de elementos al hacer scroll
const items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach((el, i) => {
        el.style.transitionDelay = (i % 3) * 90 + 'ms';
        observer.observe(el);
    });
} else {
    items.forEach(el => el.classList.add('visible'));
}
