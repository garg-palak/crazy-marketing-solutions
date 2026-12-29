
document.addEventListener("DOMContentLoaded", function () {

    // DARK / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("cms-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    function updateThemeButton() {
        if (themeToggle) {
            const isLight = document.body.classList.contains("light-mode");
            themeToggle.textContent = isLight ? "🌙" : "☀️";
            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark mode" : "Switch to light mode"
            );
        }
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("light-mode");

            const isLight = document.body.classList.contains("light-mode");

            localStorage.setItem(
                "cms-theme",
                isLight ? "light" : "dark"
            );

            updateThemeButton();
        });
    }

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .section-heading, " +
        ".section-top, .service-card, .brands-section, " +
        ".cta-section, .footer-content"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    // SCROLL PROGRESS + HEADER
    const progressBar = document.getElementById("scrollProgress");
    const header = document.querySelector(".header");

    window.addEventListener("scroll", function () {
        const scrollTop = window.scrollY;
        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            const progress = scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

            progressBar.style.width = progress + "%";
        }

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 40);
        }
    });


    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("show-menu");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("show-menu");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                navLinks.classList.remove("show-menu");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // FOOTER YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});

