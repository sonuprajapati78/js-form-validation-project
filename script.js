const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");


// Regex patterns for validation



const nameRegex = /^[A-Za-z ]+$/;
const phoneRegex = /^[0-9]{10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;


// submit event listener for the form

form.addEventListener("submit", function(e) {
    e.preventDefault();
    validateInputs();
});


// Function to validate the form fields
function validateInputs() {

    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const passwordValue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();

    // NAME
    if (nameValue === "") {
        showError(name, "Name cannot be empty");
    } else if (!nameRegex.test(nameValue)) {
        showError(name, "Only alphabets allowed");
    } else {
        showSuccess(name);
    }

    // EMAIL
    if (emailValue === "") {
        showError(email, "Email cannot be empty");
    } else if (!emailRegex.test(emailValue)) {
        showError(email, "Enter valid email");
    } else {
        showSuccess(email);
    }

    // PHONE
    if (phoneValue === "") {
        showError(phone, "Phone cannot be empty");
    } else if (!phoneRegex.test(phoneValue)) {
        showError(phone, "Enter 10 digit number");
    } else {
        showSuccess(phone);
    }

    // PASSWORD
    if (passwordValue === "") {
        showError(password, "Password cannot be empty");
    } else if (!passwordRegex.test(passwordValue)) {
        showError(password, "Min 8 char, 1 uppercase & 1 number");
    } else {
        showSuccess(password);
    }

    // CONFIRM PASSWORD
    if (confirmPasswordValue === "") {
        showError(confirmPassword, "Confirm your password");
    } else if (confirmPasswordValue !== passwordValue) {
        showError(confirmPassword, "Passwords do not match");
    } else {
        showSuccess(confirmPassword);
    }
}
// Function to show error message

function showError(input, message) {
    const formControl = input.parentElement;
    formControl.classList.remove("success");
    formControl.classList.add("error");
    const small = formControl.querySelector("small");
    small.innerText = message;
}


function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.classList.remove("error");
    formControl.classList.add("success");
    const small = formControl.querySelector("small");
    small.innerText = "";
}
