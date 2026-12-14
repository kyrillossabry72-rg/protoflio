let userName = document.getElementById('name')
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar .nav-link");
window.addEventListener("scroll", function () {
    let currentSection = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }
    });
});

let contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function (p) {

    p.preventDefault()
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let message = document.getElementById('message').value.trim();


    let nameError = document.getElementById('nameError');
    let emailError = document.getElementById('emailError');
    let messageError = document.getElementById('messageError');



    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    if (name === "") {
        nameError.textContent = "please fill the input";
        nameError.style.color = "red";
        isValid = false
    }
    if (email === "") {
        emailError.textContent = "please fill the input";
        emailError.style.color = "red";
        isValid = false
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "The email should contain on @ or .";
        emailError.style.color = "red";
        isValid = false
    }
    if (message === "") {
        messageError.textContent = "please fill the input";
        messageError.style.color = "red"
        isValid = false
    }
    if (isValid) {
        nameError.textContent = "This is true ✔";
        nameError.style.color = "green";
        emailError.textContent = "This is true ✔";
        emailError.style.color = "green";
        messageError.textContent = "This is true ✔";
        messageError.style.color = "green";
        
    }
    clearData();
});


function clearData (){
    userName.value="";
    email.value="";
    message.value="";
}