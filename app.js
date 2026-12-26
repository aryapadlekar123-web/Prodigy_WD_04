
// Select navigation elements
let menuBtn = document.querySelector(".menu-btn");
let navLinks = document.querySelector(".nav-links");

// Open and close mobile menu
menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    let isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerText = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link
let links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {
    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerText = "☰";
    });
});

// Automatically update footer year
document.querySelector("#year").innerText = new Date().getFullYear();
