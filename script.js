/* =========================================
   OPTIKS — INTERACTIVE SCRIPT
   EST. 2010 • SHAHRAH-E-LIAQUAT, KARACHI
========================================= */

const WHATSAPP_NUMBER = "923212472896";

/* 1. LOADER */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => loader.classList.add("hide"), 450);
});

/* 2. NAVBAR SCROLL */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/* 3. MOBILE MENU */
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

function toggleMenu(forceClose = false) {
    const isOpen = forceClose ? false : !navLinks.classList.contains("active");
    navLinks.classList.toggle("active", isOpen);
    document.body.classList.toggle("no-scroll", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", () => toggleMenu());

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(true));
});

/* 4. ANIMATED COUNTERS */
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        if (target >= 2000) {
            counter.textContent = target;
            return;
        }
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 55));

        function tick() {
            current += step;
            if (current >= target) {
                counter.textContent = target;
                return;
            }
            counter.textContent = current;
            requestAnimationFrame(tick);
        }
        tick();
    });
}

const statsSection = document.querySelector(".stats");
if (statsSection) {
    const statsObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) startCounters();
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
}

/* 5. SCROLL REVEAL */
const revealElements = document.querySelectorAll(
    ".section, .product-card, .service-item, .quote-section, .stat, .specialty-banner"
);
revealElements.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

revealElements.forEach(el => revealObserver.observe(el));

/* 6. PRODUCT DETAIL MODAL + WHATSAPP LINK */
const modal = document.getElementById("frameModal");
const modalClose = document.getElementById("modalClose");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalSpecs = document.getElementById("modalSpecs");
const modalWhatsapp = document.getElementById("modalWhatsapp");

document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
        const name = card.dataset.name;
        modalTag.textContent = card.dataset.tag;
        modalTitle.textContent = name;
        modalDesc.textContent = card.dataset.desc;
        modalSpecs.textContent = card.dataset.specs;

        const message = encodeURIComponent(
            `Assalam o Alaikum, I saw "${name}" on the OPTIKS website and would like pricing and details.`
        );
        modalWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    });
});

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});

/* 7. BACK TO TOP */
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 550);
});
backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* 8. FOOTER YEAR & ESCAPE KEY */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeModal();
        toggleMenu(true);
    }
});