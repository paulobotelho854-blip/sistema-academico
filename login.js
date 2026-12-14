document.getElementById("formLogin").addEventListener("submit", function(e) {
    e.preventDefault();

    if (usuario.value === "admin" && senha.value === "1234") {
        sessionStorage.setItem("login", "ok");
        window.location.href = "dashboard.html";
    } else {
        mensagemErro.textContent = "Login incorreto!";
    }
});
