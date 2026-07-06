"use strict";

/*=========================================================
  Venturo Chronométrie
  Main JavaScript
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initHeroSlider();
    initNavbar();
    initProductCards();
    initBackToTop();
    initScrollProgress();
    initSmoothScrolling();
    initCounterAnimation();

});

/*=========================================================
 HERO SLIDER
=========================================================*/

function initHeroSlider() {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".slide-indicator .dot");

    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === index);

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle("active", i === index);

        });

    }

    showSlide(currentSlide);

    setInterval(() => {

        currentSlide++;

        if (currentSlide >= slides.length) {

            currentSlide = 0;

        }

        showSlide(currentSlide);

    }, 5000);

}

/*=========================================================
 NAVBAR EFFECTS
=========================================================*/

function initNavbar() {

    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.classList.add("navbar-scrolled");

        }

        else {

            navbar.classList.remove("navbar-scrolled");

        }

    });

}

/*=========================================================
 MOBILE MENU
=========================================================*/

const menuBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuBtn.classList.toggle("open");

    });

}

/*=========================================================
 ACTIVE NAV LINK
=========================================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active-link");

        }

    });

});

/*=========================================================
 PRODUCT DETAILS
=========================================================*/

function initProductCards() {

    const cards = document.querySelectorAll(".product-card");
    const details = document.querySelectorAll(".product-details");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("click", () => {

            const id = card.dataset.product;

            const target = document.getElementById(id);

            if (!target) return;

            details.forEach(detail => {

                if (detail !== target) {

                    detail.style.display = "none";

                }

            });

            if (target.style.display === "block") {

                target.style.display = "none";

            }

            else {

                target.style.display = "block";

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "center"

                });

            }

        });

    });

}

/*=========================================================
 BACK TO TOP BUTTON
=========================================================*/

function initBackToTop() {

    const button = document.getElementById("backToTop");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            button.classList.add("show");

        }

        else {

            button.classList.remove("show");

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*=========================================================
 SCROLL PROGRESS BAR
=========================================================*/

function initScrollProgress() {

    const progress = document.getElementById("scroll-progress");

    if (!progress) return;

    window.addEventListener("scroll", () => {

        const totalHeight =

            document.documentElement.scrollHeight -

            document.documentElement.clientHeight;

        const percentage =

            (window.scrollY / totalHeight) * 100;

        progress.style.width = percentage + "%";

    });

}

/*=========================================================
 SMOOTH SCROLL
=========================================================*/

function initSmoothScrolling() {

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

}

/*=========================================================
 COUNTER ANIMATION (Future Stats Section)
=========================================================*/

function initCounterAnimation() {

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        counter.innerText = "0";

    });

}

/*=========================================================
 SCROLL REVEAL
=========================================================*/

function initRevealAnimations() {

    const reveals = document.querySelectorAll(".reveal");

    function reveal() {

        const windowHeight = window.innerHeight;

        reveals.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < windowHeight - 120) {

                item.classList.add("active");

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);

}

initRevealAnimations();

/*=========================================================
 RIPPLE BUTTON EFFECT
=========================================================*/

const rippleButtons = document.querySelectorAll(".ripple-btn");

rippleButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        const rect = this.getBoundingClientRect();

        circle.style.left = e.clientX - rect.left - diameter / 2 + "px";
        circle.style.top = e.clientY - rect.top - diameter / 2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 700);

    });

});

/*=========================================================
 IMAGE HOVER ZOOM
=========================================================*/

document.querySelectorAll(".product-img").forEach(image => {

    image.addEventListener("mousemove", e => {

        image.style.transform = "scale(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

/*=========================================================
 PRODUCT CARD TILT
=========================================================*/

document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = (y / rect.height - 0.5) * -10;

        const rotateY = (x / rect.width - 0.5) * 10;

        card.style.transform =
            `perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.04)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});

/*=========================================================
 PARALLAX HERO
=========================================================*/

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if (!hero) return;

    hero.style.backgroundPositionY =
        window.pageYOffset * 0.5 + "px";

});

/*=========================================================
 GSAP HERO ANIMATION
=========================================================*/
/*
if (typeof gsap !== "undefined") {

    gsap.from(".hero-text h1", {

        y: 80,
        opacity: 0,
        duration: 1

    });

    gsap.from(".hero-text p", {

        y: 40,
        opacity: 0,
        duration: 1.2,
        delay: .4

    });

    gsap.from(".hero-btn", {

        y: 20,
        opacity: 0,
        duration: 1,
        delay: .8

    });

}

/*=========================================================
 LAZY IMAGE LOADING
=========================================================*/

const lazyImages = document.querySelectorAll("img");

const lazyObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const img = entry.target;

        if (img.dataset.src) {

            img.src = img.dataset.src;

        }

        lazyObserver.unobserve(img);

    });

});

lazyImages.forEach(img => {

    lazyObserver.observe(img);

});

/*=========================================================
 COPY EMAIL
=========================================================*/

const email = document.querySelector(".contact-section p");

if (email) {

    email.addEventListener("click", () => {

        navigator.clipboard.writeText("support@venturo.com");

        console.log("Email copied.");

    });

}

/*=========================================================
 KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener("keydown", e => {

    if (e.key === "Home") {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

    if (e.key === "End") {

        window.scrollTo({

            top: document.body.scrollHeight,

            behavior: "smooth"

        });

    }

});

/*=========================================================
 PAGE LOADED
=========================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/*=========================================================
 HOVER SOUND PLACEHOLDER
=========================================================*/

const hoverItems = document.querySelectorAll(".product-card");

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        // future luxury hover sound

    });

});

/*=========================================================
 PREVENT DOUBLE CLICK
=========================================================*/

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("dblclick", e => {

        e.preventDefault();

    });

});

/*=========================================================
 WINDOW RESIZE
=========================================================*/

window.addEventListener("resize", () => {

    console.log(
        "Viewport:",
        window.innerWidth,
        window.innerHeight
    );

});

