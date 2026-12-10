
/* =================================
   MAISON ROYALE - VERSION 2.0
================================= */

/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {

    navLinks.classList.toggle("active", isOpen);
    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

}

menuToggle.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("active"));

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => setMenu(false));

});

document.addEventListener("click", event => {

    if (!event.target.closest(".navbar")) {

        setMenu(false);

    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        navLinks.classList.contains("active")) {

        setMenu(false);
        menuToggle.focus();

    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 800) {

        setMenu(false);

    }

});


/* 2. IMAGE FALLBACK */

document.querySelectorAll(".gallery-item img").forEach(img => {

    function handleImageError() {

        const fallback = img.dataset.fallback;

        if (fallback && !img.dataset.fallbackUsed) {

            img.dataset.fallbackUsed = "true";
            img.src = fallback;

        } else {

            img.closest(".gallery-item").hidden = true;
            img.closest(".gallery-item").style.display = "none";

        }

    }

    img.addEventListener("error", handleImageError);

    if (img.complete && img.naturalWidth === 0) {

        handleImageError();

    }

});


/* 3. SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach(element => {

        observer.observe(element);

    });

    document.body.classList.add("animations-enabled");

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* 4. HEADER & BACK TO TOP */

const header = document.querySelector(".header");

const backToTop = document.getElementById("back-to-top");

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

function updateScroll() {

    const scrollPosition = window.scrollY;

    header.classList.toggle(
        "scrolled",
        scrollPosition > 50
    );

    backToTop.classList.toggle(
        "visible",
        scrollPosition > 500
    );

    let currentSection = "home";

    document.querySelectorAll("main section[id]")
        .forEach(section => {

            if (
                scrollPosition + header.offsetHeight + 50
                >= section.offsetTop
            ) {

                currentSection = section.id;

            }

        });

    navigationLinks.forEach(link => {

        const isCurrent =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("current", isCurrent);

        if (isCurrent) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

window.addEventListener("scroll", updateScroll, {
    passive: true
});

updateScroll();

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

});


/* 5. GALLERY LIGHTBOX */

const galleryItems = document.querySelectorAll(
    ".gallery-item"
);

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById(
    "lightbox-image"
);

const lightboxCounter = document.getElementById(
    "lightbox-counter"
);

let currentImage = 0;
let availableImages = [];
let previousFocus = null;

function showImage(index) {

    if (!availableImages.length) return;

    currentImage = index;

    const image = availableImages[currentImage];

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;

    lightboxCounter.textContent =
        (currentImage + 1) + " / " + availableImages.length;

}

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const selectedImage = item.querySelector("img");

        availableImages = Array.from(galleryItems)
            .filter(button => !button.hidden)
            .map(button => button.querySelector("img"))
            .filter(img => img.complete && img.naturalWidth > 0);

        const index = availableImages.indexOf(selectedImage);

        if (index === -1) return;

        previousFocus = item;

        showImage(index);

        lightbox.showModal();

        document.body.style.overflow = "hidden";

    });

});

function nextImage() {

    if (!availableImages.length) return;

    showImage(
        (currentImage + 1) % availableImages.length
    );

}

function previousImage() {

    if (!availableImages.length) return;

    showImage(
        (currentImage - 1 + availableImages.length)
        % availableImages.length
    );

}

document.getElementById("lightbox-next")
    .addEventListener("click", nextImage);

document.getElementById("lightbox-prev")
    .addEventListener("click", previousImage);

document.getElementById("lightbox-close")
    .addEventListener("click", () => lightbox.close());

lightbox.addEventListener("close", () => {

    document.body.style.overflow = "";

    if (previousFocus) {

        previousFocus.focus();

    }

});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        lightbox.close();

    }

});

document.addEventListener("keydown", event => {

    if (!lightbox.open) return;

    if (event.key === "ArrowRight") {

        event.preventDefault();
        nextImage();

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();
        previousImage();

    }

});


/* 6. RESERVATION DATE & TIME */

const dateInput = document.getElementById("booking-date");

const timeInput = document.getElementById("booking-time");

function getMadridDateTime() {

    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Madrid",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(new Date());

    const values = {};

    parts.forEach(part => {

        values[part.type] = part.value;

    });

    return {
        date: values.year + "-" + values.month + "-" + values.day,
        time: values.hour + ":" + values.minute
    };

}

dateInput.min = getMadridDateTime().date;

/* Booking slots: 13:00 - 22:00 */

for (let hour = 13; hour <= 22; hour++) {

    for (let minute = 0; minute < 60; minute += 30) {

        if (hour === 22 && minute === 30) break;

        const time =
            String(hour).padStart(2, "0") + ":" +
            String(minute).padStart(2, "0");

        const option = document.createElement("option");

        option.value = time;
        option.textContent = time;

        timeInput.appendChild(option);

    }

}


/* 7. RESERVATION FORM */

const reservationForm = document.getElementById(
    "reservation-form"
);

const formMessage = document.getElementById("form-message");

/* DEMO SETTINGS */

const DEMO_MODE = true;

const restaurantNumber = "34600000000";

function displayMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = "form-message " + type;

}

dateInput.addEventListener("change", () => {

    formMessage.textContent = "";

    if (!dateInput.value) return;

    const selectedDate = new Date(
        dateInput.value + "T12:00:00"
    );

    if (selectedDate.getDay() === 1) {

        displayMessage(
            "Maison Royale is closed on Mondays.",
            "error"
        );

        dateInput.value = "";

    }

});

reservationForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById(
        "customer-name"
    ).value.trim();

    const email = document.getElementById(
        "customer-email"
    ).value.trim();

    const date = dateInput.value;
    const time = timeInput.value;

    const guests = document.getElementById(
        "guests"
    ).value;

    const request = document.getElementById(
        "special-request"
    ).value.trim();

    const now = getMadridDateTime();

    dateInput.min = now.date;

    if (!name || !email || !date || !time || !guests) {

        displayMessage(
            "Please complete all required fields.",
            "error"
        );

        return;

    }

    if (date < now.date) {

        displayMessage(
            "Please select a valid future date.",
            "error"
        );

        return;

    }

    if (date === now.date && time <= now.time) {

        displayMessage(
            "Please select a future time.",
            "error"
        );

        return;

    }

    const selectedDate = new Date(date + "T12:00:00");

    if (selectedDate.getDay() === 1) {

        displayMessage(
            "Maison Royale is closed on Mondays.",
            "error"
        );

        return;

    }

    const message =
        "Hello Maison Royale!\n\n" +
        "I would like to request a reservation.\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Guests: " + guests + "\n" +
        "Special requests: " + (request || "None");

    if (DEMO_MODE) {

        displayMessage(
            "Demo successful! Your reservation details are valid. No real booking has been made.",
            "success"
        );

        return;

    }

    if (restaurantNumber === "34600000000") {

        displayMessage(
            "Online reservations are not available yet.",
            "error"
        );

        return;

    }

    const whatsappURL =
        "https://wa.me/" +
        restaurantNumber +
        "?text=" +
        encodeURIComponent(message);

    displayMessage(
        "Continue in WhatsApp to send your request. Your reservation is not yet confirmed.",
        "success"
    );

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});


/* 8. FOOTER YEAR */

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " +
    new Date().getFullYear() +
    " Maison Royale. All Rights Reserved.";


/* 9. WEBSITE STATUS */

console.log("Maison Royale V2.0 loaded successfully!");
