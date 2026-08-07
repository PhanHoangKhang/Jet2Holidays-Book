document.addEventListener("DOMContentLoaded", () => {
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    const usernameError = document.getElementById("usernameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    // Username validation
    username.addEventListener("input", () => {
        if (username.value.length < 3) {
            usernameError.textContent = "Username must be at least 3 characters";
            username.classList.add("invalid");
            username.classList.remove("valid");
            usernameError.classList.remove('success')
        } else {
            username.classList.remove("invalid");
            username.classList.add("valid");
            usernameError.classList.add('success')
        }
    });

    // Email validation
    email.addEventListener("input", () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            emailError.textContent = "The email address must be in the valid format";
            email.classList.add("invalid");
            email.classList.remove("valid");
            emailError.classList.remove('success')
        } else {
            email.classList.remove("invalid");
            email.classList.add("valid");
            emailError.classList.add('success')
        }
    });

    // Password validation
    password.addEventListener("input", () => {
        const value = password.value
        
        const rules = {
            length: value.length >= 8,
            number: /[0-9]/.test(value),
            lower: /[a-z]/.test(value),
            upper: /[A-Z]/.test(value)
        };

        let valid = true

        if (value.length > 0) {
            passwordError.style.display = 'block'
        }

        Object.keys(rules).forEach(rule => {
            const error = passwordError.querySelector(`[data-rule="${rule}"]`)

            if (rules[rule]) {
                error.classList.add('success')
            }
            else {
                error.classList.remove('success')
                valid = false
            }
        })
        if (valid) {
            password.classList.add("valid");
            password.classList.remove("invalid");
        } else {
            password.classList.add("invalid");
            password.classList.remove("valid");
        }
    });
});
