// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {;

    // Add loaded class for CSS transitions
    document.body.classList.add('loaded');

    let header = document.querySelector('header');

        gsap.fromTo( header, {
            y: '-100%',
            opacity: 0,
        }, {
            y: '0%',
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
        });


});