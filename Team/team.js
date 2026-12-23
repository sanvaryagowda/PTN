document.addEventListener("DOMContentLoaded", () => {

    // 1. LOADER
    const loader = document.getElementById("loader");

    function hideLoader() {
        if (loader) {
            loader.classList.add("hidden");
        }
    }

    // Hide loader after page resources finish loading
    window.addEventListener("load", () => {
        setTimeout(hideLoader, 500);
    });

    // Safety fallback: never leave the loader stuck
    setTimeout(hideLoader, 3000);


    // 2. CURRENT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // 3. HEADER SCROLL EFFECT
    const header = document.getElementById("header");

    function handleScroll() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();


    // 4. MOBILE MENU
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("active");

            menuBtn.setAttribute("aria-expanded", isOpen);
            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );
        });

        // Close menu after clicking a link
        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open menu");
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", (event) => {
            if (
                !menuBtn.contains(event.target) &&
                !mobileMenu.contains(event.target)
            ) {
                mobileMenu.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open menu");
            }
        });
    }


    // 5. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    obs.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
    }

});
