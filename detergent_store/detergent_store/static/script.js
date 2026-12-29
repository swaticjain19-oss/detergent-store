
/* script.js */

// Wait until HTML is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Shop Now and Buy Now button functionality
    const shopButtons = document.querySelectorAll(
        '.btn-primary, .btn-nav'
    );

    shopButtons.forEach(button => {
        button.addEventListener("click", function () {
            console.log("Welcome to SparkleWash!");
        });
    });

    // Feature card animation on scroll
    const cards = document.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.7s ease";

        observer.observe(card);
    });

    // Header shadow on scroll
    const header = document.querySelector("header");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.style.boxShadow =
                "0 5px 20px rgba(0,0,0,0.15)";
        } else {
            header.style.boxShadow =
                "0 3px 15px rgba(0,0,0,0.07)";
        }
    });

});
