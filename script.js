function login() {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (!email || !pass) {
        error.innerText = "Please enter email and password.";
        return;
    }
    if (!email.endsWith("@gmail.com")) {
        error.innerText = "Email must end with @gmail.com";
        return;
    }
    window.location.href = "index.html";
}

function submitApplication() {
    alert("Application submitted successfully!");
    return false;
}
