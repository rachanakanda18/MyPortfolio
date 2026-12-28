

// FEATURE 1: Welcome Message

function showMessage() {
    const messageElement = document.getElementById("message");

    if (messageElement) {
        messageElement.innerHTML =
            "Thank you for visiting my portfolio!";
    }
}


// FEATURE 2: Typing Animation

const typingElement = document.getElementById("typing");

const words = [
    "Java Developer",
    "Full Stack Developer",
    "Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1000;
        isDeleting = true;
    }
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}


// FEATURE 3: Back To Top Button

const topButton = document.getElementById("topButton");

if (topButton) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 200) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

}

function goToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// FEATURE 4: Project Card Animation
// This feature is handled using CSS.


// FEATURE 5: Improved Contact Form Validation

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 3) {

            formMessage.textContent =
                "Name must contain at least 3 characters.";

            formMessage.style.color = "red";

        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "red";

        }
        else if (message.length < 10) {

            formMessage.textContent =
                "Message must contain at least 10 characters.";

            formMessage.style.color = "red";

        }
        else {

            formMessage.textContent =
                "Thank you! Your form is valid.";

            formMessage.style.color = "green";

            contactForm.reset();

        }

    });

}


// FEATURE 6: Mobile Hamburger Menu

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function() {

        navLinks.classList.toggle("active");

    });

}


// FINISHING TOUCH 1: Smooth Scrolling
// This feature is handled using CSS.


// FINISHING TOUCH 2: Active Navigation Highlight

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("#nav-links a");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// FINISHING TOUCH 3: Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function(element) {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
