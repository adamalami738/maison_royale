
/* =================================
   MAISON ROYALE - JAVASCRIPT
================================= */

/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* 2. GALLERY IMAGE FALLBACK */

document.querySelectorAll(".gallery-item img").forEach(img => {

    img.addEventListener("error", function () {

        const fallback = this.dataset.fallback;

        if (fallback && !this.dataset.fallbackUsed) {

            this.dataset.fallbackUsed = "true";

            this.src = fallback;

        } else {

            this.parentElement.style.display = "none";

        }

    });

});


/* 3. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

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

        element.classList.add("visible");

    });

}


/* 4. RESERVATION DATE */

const dateInput = document.getElementById("booking-date");

const today = new Date();

const localDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = localDate;


/* 5. RESERVATION FORM */

const reservationForm =
    document.getElementById("reservation-form");

const formMessage =
    document.getElementById("form-message");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("customer-name").value.trim();

    const email =
        document.getElementById("customer-email").value.trim();

    const date =
        document.getElementById("booking-date").value;

    const time =
        document.getElementById("booking-time").value;

    const guests =
        document.getElementById("guests").value;


    // Validate reservation date

    if (date < localDate) {

        formMessage.textContent =
            "Please select a future date.";

        return;

    }


    // Validate fields

    if (!name || !email || !date || !time || !guests) {

        formMessage.textContent =
            "Please complete all fields.";

        return;

    }


    // Create WhatsApp reservation message

    const message =

        "Hello Maison Royale! I would like to request a reservation.\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n" +

        "Date: " + date + "\n" +

        "Time: " + time + "\n" +

        "Guests: " + guests;


    // Replace this with the restaurant's real WhatsApp number

    const restaurantNumber = "34600000000";

    const whatsappURL =

        "https://wa.me/" +
        restaurantNumber +
        "?text=" +
        encodeURIComponent(message);


    formMessage.textContent =
        "Opening WhatsApp to send your reservation request...";

    window.open(whatsappURL, "_blank");

});


/* 6. FOOTER YEAR */

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " + new Date().getFullYear() +
    " Maison Royale. All Rights Reserved.";


/* 7. CONSOLE MESSAGE */

console.log("Maison Royale website loaded successfully!");
