
// ==============================
// MOBILE NAVIGATION
// ==============================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// CLOSE MENU AFTER CLICKING NAV LINK
document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

// ==============================
// PROJECT FILTER
// ==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.getAttribute("data-filter");

        projectCards.forEach(function (card) {
            const projectCategory = card.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});

// ==============================
// ACTIVE NAVIGATION ON CLICK
// ==============================
document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {

        document.querySelectorAll(".nav-link").forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// ==============================
// GMAIL EMAIL CONNECTION
// ==============================
const emailAddress = "sukmamelatii1501@gmail.com";

const gmailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(emailAddress);

// Semua link Gmail diarahkan ke halaman tulis pesan Gmail
document.querySelectorAll(".gmail-link").forEach(function (link) {
    link.href = gmailLink;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
});
