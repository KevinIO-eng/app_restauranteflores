
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensaje");

    if (usuario.trim() !== "" && password.trim() !== "") {
        mensaje.textContent = "Inicio de sesión de prueba realizado correctamente.";
        mensaje.className = "text-success mt-3";
    }
});
