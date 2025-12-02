function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if (username === "" || password === "") {
        errorMsg.textContent = "All fields are required!";
        return;
    }

    // Dummy login check
    if (username === "admin" && password === "1234") {
        errorMsg.style.color = "green";
        errorMsg.textContent = "Login Successful!";
    } else {
        errorMsg.style.color = "red";
        errorMsg.textContent = "Invalid Username or Password!";
    }
}

// Show & Hide password
document.getElementById("togglePassword").addEventListener("click", function () {
    let passwordInput = document.getElementById("password");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        this.textContent = "👁️";
    }
});
