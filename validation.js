// ===============================
// Registration Form Validation
// ===============================

function validateRegister() {

    const name = document.getElementById("fullname").value.trim();
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const gender = document.getElementById("gender").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;

    // Name validation
    if (name === "") {
        alert("Please enter your full name.");
        return false;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name should contain only letters.");
        return false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return false;
    }

    // Gender validation
    if (gender === "") {
        alert("Please select your gender.");
        return false;
    }

    // Password validation
    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return false;
    }

    // Confirm password
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    alert("Registration successful!");
    return true;
}


// ===============================
// Login Form Validation
// ===============================

function validateLogin() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("loginPassword").value;

    // Username validation
    if (username === "") {
        alert("Please enter your username.");
        return false;
    }

    // Password validation
    if (password === "") {
        alert("Please enter your password.");
        return false;
    }

    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return false;
    }

    alert("Login successful!");
    return true;
}
