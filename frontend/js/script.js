
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // CLOSE MOBILE MENU AFTER CLICK
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navbar.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // HEADER SHADOW ON SCROLL
    const header = document.getElementById("header");

    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 20);
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();

    // ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .about-image, " +
        ".service-card, .process-step, .stat-item, .info-item"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // AUTOMATIC COPYRIGHT YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();

});
