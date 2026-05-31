document.addEventListener('DOMContentLoaded', function () {
    initHeroSlideshow();
    initProductSwatches();
    initFeaturedGallery();
});

function initHeroSlideshow() {
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('.hero-dots span'));
    if (!slides.length) return;

    const INTERVAL = 5000;
    let current = 0;
    let timer = null;

    function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    function next() {
        show(current + 1);
    }

    function start() {
        timer = window.setInterval(next, INTERVAL);
    }

    function restart() {
        window.clearInterval(timer);
        start();
    }

    dots.forEach((dot, i) => {
        dot.setAttribute('role', 'button');
        dot.setAttribute('tabindex', '0');
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', () => {
            show(i);
            restart();
        });
        dot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                show(i);
                restart();
            }
        });
    });

    show(0);
    start();
}

function initProductSwatches() {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach((card) => {
        const mainImg = card.querySelector('.product-media img');
        const swatches = card.querySelectorAll('.swatches .swatch');
        if (!mainImg || !swatches.length) return;

        const targetId = card.getAttribute('href');
        const lightboxImg = targetId && targetId.charAt(0) === '#'
            ? document.querySelector(targetId + ' .lightbox-img-wrap img')
            : null;

        swatches.forEach((swatch) => {
            swatch.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const full = swatch.getAttribute('data-full');
                if (full) {
                    mainImg.src = full;
                    if (lightboxImg) lightboxImg.src = full;
                }
                swatches.forEach((s) => s.classList.remove('active'));
                swatch.classList.add('active');
            });
        });
    });
}

function initFeaturedGallery() {
    const gallery = document.querySelector('.featured-gallery');
    if (!gallery) return;

    const slides = Array.from(gallery.querySelectorAll('.fp-slide'));
    const dots = Array.from(gallery.querySelectorAll('.fp-dots button'));
    if (!slides.length || !dots.length) return;

    function show(index) {
        const target = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === target));
        dots.forEach((dot, i) => {
            const isActive = i === target;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
    }

    dots.forEach((dot, i) => {
        dot.setAttribute('role', 'tab');
        dot.addEventListener('click', () => show(i));
    });

    show(0);
}
