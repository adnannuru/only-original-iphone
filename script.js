/* Only Original - Premium Website */

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling
    document.querySelectorAll('nav a, .btn').forEach(link => {
        link.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal animation
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(
        '.hero-content, .hero-image, #about, .card, #contact'
    ).forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });

    // Welcome message in console
    console.log("ONLY ORIGINAL Website Loaded Successfully!");
});