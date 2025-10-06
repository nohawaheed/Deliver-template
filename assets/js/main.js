// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {;

    // Add loaded class for CSS transitions
    document.body.classList.add('loaded');

    let header = document.querySelector('.header');
    let navContainer = document.querySelector('nav .container');
    let tl = gsap.timeline();

        tl.fromTo( header, {
            y: '-100%',
            opacity: 0,
        }, {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }).fromTo(navContainer, {
            y: '-100%',
            opacity: 0,
        }, {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
    });

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    let lastScroll = 0;

    ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
            const currentScroll = self.scroll();

            if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down → hide navbar
                header.classList.add("hidden");
                header.style.transition = 'transform 0.4s ease';
            } else {
            // Scrolling up → show navbar
                header.classList.remove("hidden");
                header.style.transition = 'transform 0.4s ease';
            }

            lastScroll = currentScroll;
        },
    });

});