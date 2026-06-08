// ==========================
// DARK MODE TOGGLE
// ==========================

const darkModeToggle = document.getElementById("darkModeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");

    if (darkModeToggle) {
        darkModeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';
    }
}

if (darkModeToggle) {

    darkModeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (
            document.body.classList.contains("dark-mode")
        ) {

            localStorage.setItem("theme", "dark");

            darkModeToggle.innerHTML =
                '<i class="fas fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "light");

            darkModeToggle.innerHTML =
                '<i class="fas fa-moon"></i>';
        }
    });

}

// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const revealElements =
    document.querySelectorAll(
        ".card, .project-card, .contact-card, .achievement-card, .timeline-item"
    );

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

// ==========================
// BACK TO TOP BUTTON
// ==========================

const backToTopBtn =
    document.createElement("button");

backToTopBtn.innerHTML =
    '<i class="fas fa-arrow-up"></i>';

backToTopBtn.id = "backToTop";

document.body.appendChild(backToTopBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTopBtn.style.display = "block";

    } else {

        backToTopBtn.style.display = "none";
    }

});

backToTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================
// ACTIVE NAVIGATION LINK
// ==========================

const navLinks =
    document.querySelectorAll("nav a");

const currentPage =
    window.location.pathname
    .split("/")
    .pop();

navLinks.forEach((link) => {

    const linkPage =
        link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

    }

});

// ==========================
// CONTACT FORM
// ==========================

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            alert(
                "Thank you! Your message has been submitted successfully."
            );

            contactForm.reset();

        }
    );
}

// ==========================
// SMOOTH SCROLLING
// ==========================

document.querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (target) {

                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });

// ==========================
// TYPING EFFECT
// ==========================

const heroTitle =
    document.querySelector(".hero h3");

if (heroTitle) {

    const text =
        "Python Developer | AI Enthusiast | Machine Learning Engineer";

    let index = 0;

    heroTitle.innerHTML = "";

    function typeWriter() {

        if (index < text.length) {

            heroTitle.innerHTML +=
                text.charAt(index);

            index++;

            setTimeout(
                typeWriter,
                60
            );

        }

    }

    typeWriter();

}

// ==========================
// CURRENT YEAR FOOTER
// ==========================

const footerYear =
    document.getElementById("year");

if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}

// ==========================
// PROJECT CARD HOVER EFFECT
// ==========================

const projectCards =
    document.querySelectorAll(".project-card");

projectCards.forEach((card) => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-12px)";

        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0)";

        }
    );

});