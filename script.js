
/* =====================================
   THEME MANAGEMENT
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Retrieve saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

if (savedTheme === "dark" || savedTheme === "light") {

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

} else {

    document.documentElement.setAttribute(
        "data-theme",
        "light"
    );

}


// Update theme button icon

function updateThemeIcon() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Initial icon

updateThemeIcon();


// Switch theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "light" ? "dark" : "light";


    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );


    // Save theme preference

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );


    updateThemeIcon();

});



/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close navigation after clicking a link

const navigationItems =
    document.querySelectorAll(".nav-links a");


navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Close navigation using Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        navLinks.classList.contains("active")) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.focus();

    }

});



/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


// Disable animations for reduced-motion users

if (!prefersReducedMotion) {

    const revealElements = document.querySelectorAll(

        ".section-label, " +
        ".hero-content, " +
        ".hero-image-wrapper, " +
        ".about-content, " +
        ".skills-container, " +
        ".project-row, " +
        ".contact-intro, " +
        ".contact h2, " +
        ".contact-email, " +
        ".social-links"

    );


    // Add reveal class

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    // Observe elements while scrolling

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }

    );


    // Start observing

    revealElements.forEach(element => {

        observer.observe(element);

    });

}
