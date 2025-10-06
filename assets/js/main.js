// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {

    // Add loaded class for CSS transitions
    document.body.classList.add('loaded');

    let header = document.querySelector('.header');
    let navContainer = document.querySelector('nav .container');

    let tl = gsap.timeline();

        tl.fromTo( header,
        {
            y: '-100%',
            opacity: 0,
        },
        {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }).fromTo(navContainer,
        {
            y: '-100%',
            opacity: 0,
        },
        {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
        }).fromTo('.hero-section span, .hero-section h1, .hero-section .description',
        {
            y: '5%',
            opacity: 0,
        },
        {
            y: '0%',
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
        }).from(".hero-section .delivery-man",
        {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
        }).from(".hero-section .img-1, .hero-section .img-2",
        {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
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

    gsap.to(".img-1", {
        y: 20, // moves up
        ease: "none",
        scrollTrigger: {
            trigger: ".image-section",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 2,
        }
    });

    gsap.to(".img-2", {
        y: -20, // moves down
        ease: "none",
        scrollTrigger: {
            trigger: ".image-section",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 2,
        }
    });

    // stats animation
    const heroSection = document.querySelector('.hero-section');
    const timeLine = gsap.timeline({
    scrollTrigger: {
        trigger: heroSection,
        start: "bottom 100%",
        toggleActions: "play none none none", // play once
    }
    });

    timeLine.from('.animate-me', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2, // delay between each element
    });

});