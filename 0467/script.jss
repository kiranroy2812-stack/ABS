
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");

    menuBtn.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    formStatus.textContent =
        "Thank you, " + name + "! Your form is ready for submission.";

    formStatus.style.color = "green";

    contactForm.reset();
});
