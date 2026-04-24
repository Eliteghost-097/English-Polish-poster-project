// script.js
document.addEventListener('DOMContentLoaded', () => {
    console.log("Footsteps of History — WWII Heritage Tour Website");

    // Add hover effect on all cards
    const cards = document.querySelectorAll('.highlight-card-full, .impact-card, .info-box, .highlight-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateX(5px)';
            card.style.transition = '0.2s';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateX(0)';
        });
    });

    // Active nav link highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Optional: Add a small respectful right-click message on images
    const imageAreas = document.querySelectorAll('.left-auschwitz, .right-warsaw');
    imageAreas.forEach(area => {
        area.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            alert("🕯️ Remember with respect. These sites honor millions of lives lost.");
        });
    });
});