/*==================================================
 EduVerse Academy
 Main JavaScript
==================================================*/

// ======================
// Mobile Navigation
// ======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuBtn.innerHTML = navLinks.classList.contains("active")
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}

// Close menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        if (menuBtn) {

            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

        }

    });

});

// ======================
// Sticky Header
// ======================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";

    } else {

        header.style.boxShadow = "0 2px 15px rgba(0,0,0,.05)";

    }

});

// ======================
// Back To Top Button
// ======================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ======================
// Counter Animation
// ======================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 120;

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                }

            };

            update();

            counterObserver.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// ======================
// Scroll Animation
// ======================

const revealElements = document.querySelectorAll(

    ".feature-card, .course-card, .faculty-card, .gallery-item, .testimonial-card, .stat-card"

);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(item => {

    revealObserver.observe(item);

});

// ======================
// Gallery Zoom Effect
// ======================

document.querySelectorAll(".gallery-item img").forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

// ======================
// FAQ Toggle
// ======================

document.querySelectorAll(".faq-item").forEach(item => {

    const answer = item.querySelector("p");

    if (answer) {

        answer.style.display = "none";

    }

    item.addEventListener("click", () => {

        const isVisible = answer.style.display === "block";

        document.querySelectorAll(".faq-item p").forEach(p => {

            p.style.display = "none";

        });

        answer.style.display = isVisible ? "none" : "block";

    });

});

// ======================
// Smooth Scroll
// ======================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ======================
// Current Year
// ======================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

// ======================
// Page Loaded
// ======================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("EduVerse Academy Loaded Successfully!");

});