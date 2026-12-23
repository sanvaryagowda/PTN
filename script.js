/* ==========================================
   PLAN YOUR TRIP IN NATURE
   script.js
   STABLE VERSION - NO AUTO SCROLL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ==========================================
       ELEMENTS
    ========================================== */

    const natureLoader = document.getElementById("natureLoader");
    const navbar = document.getElementById("navbar");
    const menuButton = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");
    const menuIcon = menuButton?.querySelector("i");
    const backToTop = document.getElementById("backToTop");


    /* ==========================================
       NATURE JOURNEY LOADER
    ========================================== */

    if (natureLoader) {

        const message = document.getElementById("loaderMessage");
        const percent = document.getElementById("loaderPercent");

        const messages = [
            "Finding peaceful stays...",
            "Exploring beautiful places...",
            "Connecting with nature...",
            "Preparing your escape...",
            "Your journey is ready."
        ];

        let progress = 0;

        const progressTimer = setInterval(() => {

            progress += Math.floor(Math.random() * 8) + 3;

            if (progress >= 100) {
                progress = 100;
                clearInterval(progressTimer);
            }

            if (percent) {
                percent.textContent = `${progress}%`;
            }

            const index = Math.min(
                Math.floor(progress / 25),
                messages.length - 1
            );

            if (message) {
                message.textContent = messages[index];
            }

        }, 120);


        window.addEventListener("load", () => {

            setTimeout(() => {

                natureLoader.classList.add("hide");

            }, 3500);

        });

    }


    /* ==========================================
       MOBILE MENU
    ========================================== */

    const closeMenu = () => {

        menu?.classList.remove("active");

        menuIcon?.classList.remove("fa-times");
        menuIcon?.classList.add("fa-bars");

    };


    menuButton?.addEventListener("click", () => {

        const isOpen = menu?.classList.toggle("active");

        menuIcon?.classList.toggle("fa-bars", !isOpen);
        menuIcon?.classList.toggle("fa-times", Boolean(isOpen));

    });


    menu?.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMenu);

    });


    /* ==========================================
       NAVBAR
       DOES NOT MOVE PAGE
    ========================================== */

    const updateNavbar = () => {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 80
        );

    };

    updateNavbar();

    window.addEventListener(
        "scroll",
        updateNavbar,
        { passive: true }
    );


    /* ==========================================
       HERO TYPING EFFECT
    ========================================== */

    const typing = document.getElementById("typing");

    if (typing) {

        const words = [
            "Nature Stays",
            "Coffee Estates",
            "Weekend Escapes",
            "Luxury Villas",
            "Homestays"
        ];

        let wordIndex = 0;
        let letterIndex = 0;
        let deleting = false;

        const type = () => {

            const word = words[wordIndex];

            typing.textContent =
                word.substring(0, letterIndex);


            if (!deleting && letterIndex < word.length) {

                letterIndex++;

            }

            else if (!deleting) {

                deleting = true;

                setTimeout(type, 1200);

                return;

            }

            else if (letterIndex > 0) {

                letterIndex--;

            }

            else {

                deleting = false;

                wordIndex =
                    (wordIndex + 1) % words.length;

            }


            setTimeout(
                type,
                deleting ? 60 : 120
            );

        };

        type();

    }


    /* ==========================================
       COUNTERS
    ========================================== */

    const counters =
        document.querySelectorAll(".counter");

    if ("IntersectionObserver" in window) {

        const counterObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) return;

                        const counter =
                            entry.target;

                        const target =
                            Number(counter.dataset.target);

                        let count = 0;

                        const increment =
                            target / 120;


                        const updateCounter = () => {

                            count += increment;

                            if (count < target) {

                                counter.textContent =
                                    String(Math.ceil(count));

                                requestAnimationFrame(
                                    updateCounter
                                );

                            }

                            else {

                                counter.textContent =
                                    `${target}+`;

                            }

                        };

                        updateCounter();

                        observer.unobserve(counter);

                    });

                },
                {
                    threshold: 0.5
                }
            );


        counters.forEach((counter) => {

            counterObserver.observe(counter);

        });

    }


    /* ==========================================
       TESTIMONIALS
    ========================================== */

    const testimonials =
        document.querySelectorAll(".testimonial");

    if (testimonials.length) {

        let testimonialIndex = 0;

        const showTestimonial = (index) => {

            testimonials.forEach(
                (item, itemIndex) => {

                    item.classList.toggle(
                        "active",
                        itemIndex === index
                    );

                }
            );

        };

        showTestimonial(testimonialIndex);

        setInterval(() => {

            testimonialIndex =
                (testimonialIndex + 1) %
                testimonials.length;

            showTestimonial(testimonialIndex);

        }, 5000);

    }


    /* ==========================================
       FAQ
    ========================================== */

    const faqItems =
        document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {

        const question =
            item.querySelector(".faq-question");

        question?.addEventListener(
            "click",
            () => {

                faqItems.forEach((faq) => {

                    if (faq !== item) {

                        faq.classList.remove("active");

                    }

                });

                item.classList.toggle("active");

            }
        );

    });


    /* ==========================================
       BACK TO TOP
       
       IMPORTANT:
       No automatic scrolling.
       Only moves when USER clicks the button.
    ========================================== */

    if (backToTop) {

        const updateBackToTop = () => {

            backToTop.style.display =
                window.scrollY > 400
                    ? "flex"
                    : "none";

        };

        updateBackToTop();

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );


        backToTop.addEventListener(
            "click",
            () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* ==========================================
       ACTIVE NAVIGATION
       
       Only detects position.
       DOES NOT CHANGE SCROLL POSITION.
    ========================================== */

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll("nav a");


    const updateActiveNavigation = () => {

        let currentId = "";

        sections.forEach((section) => {

            if (
                window.scrollY >=
                section.offsetTop - 120
            ) {

                currentId = section.id;

            }

        });


        navLinks.forEach((link) => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                `#${currentId}`
            );

        });

    };


    updateActiveNavigation();

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );


    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const revealElements =
        document.querySelectorAll(
            ".fade-up, .fade-left, .fade-right, .zoom-in"
        );


    if (
        "IntersectionObserver" in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting)
                            return;

                        entry.target.classList.add(
                            "show"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    });

                },
                {
                    threshold: 0.15
                }
            );


        revealElements.forEach((element) => {

            revealObserver.observe(element);

        });

    }


    /* ==========================================
       GALLERY LIGHTBOX
    ========================================== */

    document
        .querySelectorAll(".gallery-grid img")
        .forEach((image) => {

            image.addEventListener(
                "click",
                () => {

                    const overlay =
                        document.createElement("div");

                    const closeButton =
                        document.createElement("span");

                    const preview =
                        document.createElement("img");


                    overlay.className =
                        "lightbox";

                    closeButton.className =
                        "close-lightbox";

                    closeButton.textContent =
                        "×";


                    preview.src =
                        image.currentSrc ||
                        image.src;

                    preview.alt =
                        image.alt ||
                        "Gallery";


                    overlay.append(
                        closeButton,
                        preview
                    );

                    document.body.appendChild(
                        overlay
                    );


                    overlay.addEventListener(
                        "click",
                        () => overlay.remove()
                    );

                }
            );

        });


    /* ==========================================
       CONTACT FORM
    ========================================== */

    const contactForm =
        document.querySelector(
            ".contact-form form"
        );


    contactForm?.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();


            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }


            const endpoint =
                contactForm.action;


            if (!endpoint) {

                alert(
                    "Contact form endpoint is not configured."
                );

                return;

            }


            const submitButton =
                contactForm.querySelector(
                    'button[type="submit"]'
                );


            const originalText =
                submitButton?.textContent;


            if (submitButton) {

                submitButton.disabled = true;

                submitButton.textContent =
                    "Sending...";

            }


            try {

                const response =
                    await fetch(
                        endpoint,
                        {
                            method: "POST",
                            body:
                                new FormData(
                                    contactForm
                                ),
                            headers: {
                                Accept:
                                    "application/json"
                            }
                        }
                    );


                const result =
                    await response.json();


                if (
                    response.ok &&
                    result.success
                ) {

                    alert(
                        "Success! Your message has been sent."
                    );

                    contactForm.reset();

                }

                else {

                    alert(
                        result.message ||
                        "Please try again."
                    );

                }

            }

            catch (error) {

                console.error(error);

                alert(
                    "Something went wrong. Please try again."
                );

            }

            finally {

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.textContent =
                        originalText ||
                        "Send Message";

                }

            }

        }
    );


    /* ==========================================
       NEWSLETTER
    ========================================== */

    const newsletter =
        document.querySelector(
            ".newsletter form"
        );


    newsletter?.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const email =
                newsletter
                    .querySelector("input")
                    ?.value
                    .trim();


            if (!email) {

                alert(
                    "Please enter your email."
                );

                return;

            }


            alert(
                "Successfully subscribed!"
            );

            newsletter.reset();

        }
    );


    /* ==========================================
       SEARCH
    ========================================== */

    const searchButton =
        document.querySelector(".search-btn");


    searchButton?.addEventListener(
        "click",
        () => {

            const destination =
                document
                    .querySelector(
                        ".search-item select"
                    )
                    ?.value;


            alert(
                `Searching available stays in ${destination}...`
            );

        }
    );


    /* ==========================================
       CURRENT YEAR
    ========================================== */

    const year =
        document.getElementById("year");


    if (year) {

        year.textContent =
            String(new Date().getFullYear());

    }


    /* ==========================================
       CONSOLE
    ========================================== */

    console.log(
        "%c🌿 Plan Your Trip In Nature",
        "color:#2d6a4f;font-size:18px;font-weight:bold;"
    );

    console.log(
        "%cWebsite Developed Successfully",
        "color:#40916c;font-size:14px;"
    );

});
// ==========================================
// 4-EDGE CONFETTI BURST
// ==========================================

function createConfettiBurst() {

    const container =
        document.getElementById("confetti-container");

    if (!container) {
        console.log("Confetti container not found");
        return;
    }


    const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#8338ec",
        "#ffffff",
        "#ff9f1c",
        "#2ec4b6"
    ];


    // Detect screen size
    const width = window.innerWidth;


    // Keep mobile lighter
    let totalPieces = 80;

    if (width <= 600) {
        totalPieces = 40;
    }

    else if (width <= 1024) {
        totalPieces = 60;
    }

    else {
        totalPieces = 80;
    }


    // ==========================================
    // CREATE CONFETTI
    // ==========================================

    for (let i = 0; i < totalPieces; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");


        // Random color
        confetti.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];


        // ==========================================
        // RANDOM EDGE
        // ==========================================

        const edge =
            Math.floor(Math.random() * 4);


        let startX;
        let startY;
        let angle;


        /*
         * 0 = TOP
         * 1 = RIGHT
         * 2 = BOTTOM
         * 3 = LEFT
         */


        // TOP
        if (edge === 0) {

            startX =
                Math.random() * 100;

            startY = -2;

            angle =
                Math.PI / 2 +
                (Math.random() - 0.5) * 1.2;

        }


        // RIGHT
        else if (edge === 1) {

            startX = 102;

            startY =
                Math.random() * 100;

            angle =
                Math.PI +
                (Math.random() - 0.5) * 1.2;

        }


        // BOTTOM
        else if (edge === 2) {

            startX =
                Math.random() * 100;

            startY = 102;

            angle =
                -Math.PI / 2 +
                (Math.random() - 0.5) * 1.2;

        }


        // LEFT
        else {

            startX = -2;

            startY =
                Math.random() * 100;

            angle =
                (Math.random() - 0.5) * 1.2;

        }


        // Set starting position
        confetti.style.left =
            `${startX}%`;

        confetti.style.top =
            `${startY}%`;


        // ==========================================
        // BURST DISTANCE
        // ==========================================

        const distance =
            180 +
            Math.random() * 350;


        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        confetti.style.setProperty(
            "--x",
            `${x}px`
        );

        confetti.style.setProperty(
            "--y",
            `${y}px`
        );


        // Slightly different animation speed
        confetti.style.animationDuration =
            `${1.6 + Math.random() * 1.2}s`;


        container.appendChild(confetti);


        // Remove after animation
        setTimeout(() => {

            confetti.remove();

        }, 3200);

    }

}


// ==========================================
// BURST EVERY 2 SECONDS
// ==========================================

window.addEventListener("load", () => {

    console.log("🎉 4-edge confetti loaded");


    // First burst after 1 second
    setTimeout(() => {

        createConfettiBurst();

    }, 1000);


    // Every 2 seconds
    setInterval(() => {

        createConfettiBurst();

    }, 2000);

});
/* =========================================================
   LAUNCH DAY CELEBRATION
   Top Shower + Golden Sparkles + Nature Leaves
   Every 2 Seconds
   Responsive
   No Rotation
   ========================================================= */

(function () {
    "use strict";

    const launchContainer = document.getElementById("launch-effects");

    if (!launchContainer) {
        console.warn("Launch effects container not found.");
        return;
    }

    /* ---------------------------------------------
       RESPONSIVE PARTICLE COUNTS
       --------------------------------------------- */

    function getParticleCounts() {

        const width = window.innerWidth;

        if (width <= 600) {
            return {
                confetti: 22,
                sparkle: 10,
                leaves: 5
            };
        }

        if (width <= 1024) {
            return {
                confetti: 38,
                sparkle: 16,
                leaves: 8
            };
        }

        return {
            confetti: 55,
            sparkle: 22,
            leaves: 10
        };
    }

    /* ---------------------------------------------
       RANDOM NUMBER
       --------------------------------------------- */

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    /* ---------------------------------------------
       TOP CONFETTI SHOWER
       --------------------------------------------- */

    function createTopShower(count) {

        const colors = [
            "#2e7d32",
            "#66bb6a",
            "#ffd700",
            "#f5f5f5",
            "#d4af37",
            "#81c784"
        ];

        for (let i = 0; i < count; i++) {

            const particle = document.createElement("div");

            particle.className =
                "launch-particle launch-confetti";

            particle.style.left = `${random(0, 100)}%`;

            particle.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            particle.style.setProperty(
                "--move-x",
                `${random(-180, 180)}px`
            );

            particle.style.animationDuration =
                `${random(2.5, 4.5)}s`;

            particle.style.animationDelay =
                `${random(0, 0.5)}s`;

            launchContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 5500);
        }
    }

    /* ---------------------------------------------
       GOLDEN SPARKLES
       --------------------------------------------- */

    function createGoldenSparkles(count) {

        for (let i = 0; i < count; i++) {

            const sparkle = document.createElement("div");

            sparkle.className =
                "launch-particle launch-sparkle";

            sparkle.style.left = `${random(5, 95)}%`;
            sparkle.style.top = `${random(8, 45)}%`;

            sparkle.style.setProperty(
                "--spark-x",
                `${random(-180, 180)}px`
            );

            sparkle.style.setProperty(
                "--spark-y",
                `${random(60, 250)}px`
            );

            sparkle.style.animationDuration =
                `${random(1.2, 2.2)}s`;

            sparkle.style.animationDelay =
                `${random(0, 0.5)}s`;

            launchContainer.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 3000);
        }
    }

    /* ---------------------------------------------
       NATURE LEAVES
       --------------------------------------------- */

    function createNatureLeaves(count) {

        for (let i = 0; i < count; i++) {

            const leaf = document.createElement("div");

            leaf.className =
                "launch-particle launch-leaf";

            leaf.style.left = `${random(0, 100)}%`;

            leaf.style.top = "-25px";

            leaf.style.setProperty(
                "--leaf-x",
                `${random(-250, 250)}px`
            );

            leaf.style.animationDuration =
                `${random(3.5, 5.5)}s`;

            leaf.style.animationDelay =
                `${random(0, 0.8)}s`;

            launchContainer.appendChild(leaf);

            setTimeout(() => {
                leaf.remove();
            }, 6500);
        }
    }

    /* ---------------------------------------------
       COMPLETE LAUNCH BURST
       --------------------------------------------- */

    function launchCelebration() {

        const counts = getParticleCounts();

        createTopShower(counts.confetti);
        createGoldenSparkles(counts.sparkle);
        createNatureLeaves(counts.leaves);
    }

    /* ---------------------------------------------
       FIRST BURST
       --------------------------------------------- */

    window.addEventListener("load", function () {

        setTimeout(() => {
            launchCelebration();
        }, 1000);

    });

    /* ---------------------------------------------
       REPEAT EVERY 2 SECONDS
       --------------------------------------------- */

    setInterval(() => {

        launchCelebration();

    }, 2000);

})();

/* HOMEPAGE SKELETON LOADER */

(() => {
    const skeleton = document.getElementById("pageSkeleton");

    if (!skeleton) return;

    let isHidden = false;

    function hideSkeleton() {
        if (isHidden) return;

        isHidden = true;
        skeleton.classList.add("hide");

        setTimeout(() => {
            skeleton.remove();
        }, 700);
    }

    // Reveal the real homepage when resources finish loading
    window.addEventListener("load", () => {
        setTimeout(hideSkeleton, 400);
    }, { once: true });

    // Safety fallback if a resource takes too long
    setTimeout(hideSkeleton, 8000);
})();
