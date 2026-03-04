document.getElementById("loginBtn").addEventListener("click", function() {

    let usuario = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Validación simple
    if (usuario === "admin" && password === "1234") {
        alert("Login correcto");
        window.location.href = "profile.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }

});