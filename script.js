// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideDown 0.5s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.game-card, .video-card, .feature').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'g') {
        document.querySelector('#games').scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'y') {
        document.querySelector('#youtube').scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 't') {
        document.querySelector('#tiktok').scrollIntoView({ behavior: 'smooth' });
    }
});

// Console message
console.log('🎮 Entertainment Hub loaded! Use G, Y, T keys to jump to sections.');