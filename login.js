function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Demo only (not secure)
    if (username === "c6h12o6" && password === "class9 1") {
        alert("Login Successful!");
        // Redirect to another page
        window.location.href = "home.html";
    } else {
        document.getElementById("message").textContent =
            "Invalid username or password.";
    }
}