alert("Welcome to my Portfolio!");

// Time-Based Greeting
let hour = new Date().getHours();
let greeting;

if (hour < 12) {
    greeting = "Good Morning";
}
else if (hour < 17) {
    greeting = "Good Afternoon";
}
else {
    greeting = "Good Evening";
}

document.getElementById("greeting").textContent = greeting;

// Display Current Year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark and Light Mode
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    }
    else {
        themeBtn.textContent = "Dark Mode";
    }
});

// Skills Array
let skills = ["HTML", "CSS", "JavaScript", "Java", "Python", "C"];

let skillList = document.getElementById("skillList");

for (let i = 0; i < skills.length; i++) {
    let li = document.createElement("li");
    li.textContent = skills[i];
    skillList.appendChild(li);
}

// Contact Form Validation
let form = document.getElementById("contactForm");
let formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("msg").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        formMsg.textContent = "Name must have at least 3 characters.";
    }
    else if (!emailPattern.test(email)) {
        formMsg.textContent = "Enter a valid email address.";
    }
    else if (message.length < 10) {
        formMsg.textContent = "Message must have at least 10 characters.";
    }
    else {
        formMsg.textContent = "Thank you, " + name + "! Form submitted successfully.";
        form.reset();
    }
});

// Back to Top Button
let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Confirm Before Opening Project
let links = document.querySelectorAll(".project-link");

links.forEach(function(link) {
    link.addEventListener("click", function(e) {
        let answer = confirm("Do you want to open this project?");

        if (!answer) {
            e.preventDefault();
        }
    });
});