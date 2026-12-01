
const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("togglePassword");
const strengthText = document.getElementById("strength");
const strengthBar = document.getElementById("strengthBar");
const suggestionsText = document.getElementById("suggestions");

const checks = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    number: document.getElementById("number"),
    special: document.getElementById("special")
};

toggleButton.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "HIDE";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "SHOW";
    }
});

function updateCheck(element, passed, message) {
    element.textContent = (passed ? "✓ " : "○ ") + message;
    element.style.color = passed ? "#36d6bd" : "#9aa8bb";
}

function checkPassword() {
    const password = passwordInput.value;

    if (password.length === 0) {
        strengthText.textContent = "Not checked";
        strengthBar.style.width = "0%";
        suggestionsText.textContent =
            "Enter a sample password to receive security suggestions.";

        updateCheck(checks.length, false, "At least 12 characters");
        updateCheck(checks.uppercase, false, "Uppercase letters (A-Z)");
        updateCheck(checks.lowercase, false, "Lowercase letters (a-z)");
        updateCheck(checks.number, false, "Contains numbers (0-9)");
        updateCheck(checks.special, false, "Special characters (!@#)");
        return;
    }

    const results = {
        length: password.length >= 12,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    updateCheck(checks.length, results.length, "At least 12 characters");
    updateCheck(checks.uppercase, results.uppercase, "Uppercase letters (A-Z)");
    updateCheck(checks.lowercase, results.lowercase, "Lowercase letters (a-z)");
    updateCheck(checks.number, results.number, "Contains numbers (0-9)");
    updateCheck(checks.special, results.special, "Special characters (!@#)");

    const score = Object.values(results).filter(Boolean).length;

    let strength = "";
    let percentage = 0;
    let color = "";

    if (score <= 2) {
        strength = "Weak";
        percentage = 30;
        color = "#ff626f";
    } else if (score <= 4) {
        strength = "Medium";
        percentage = 65;
        color = "#f5bd4f";
    } else {
        strength = "Strong";
        percentage = 100;
        color = "#36d6bd";
    }

    strengthText.textContent = strength;
    strengthText.style.color = color;
    strengthBar.style.width = percentage + "%";
    strengthBar.style.background = color;

    const suggestions = [];

    if (!results.length) {
        suggestions.push("Use at least 12 characters.");
    }

    if (!results.uppercase) {
        suggestions.push("Add an uppercase letter.");
    }

    if (!results.lowercase) {
        suggestions.push("Add a lowercase letter.");
    }

    if (!results.number) {
        suggestions.push("Include a number.");
    }

    if (!results.special) {
        suggestions.push("Include a special character.");
    }

    if (suggestions.length === 0) {
        suggestionsText.textContent =
            "Great! Your sample password meets all five basic requirements. Avoid reusing passwords and consider using a password manager.";
    } else {
        suggestionsText.textContent = suggestions.join(" ");
    }
}

passwordInput.addEventListener("input", checkPassword);
