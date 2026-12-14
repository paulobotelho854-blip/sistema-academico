if (sessionStorage.getItem("login") !== "ok") {
    location.href = "index.html";
}

formCadastro.onsubmit = function(e) {
    e.preventDefault();

    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    alunos.push({
        nome: nome.value,
        ra: ra.value,
        curso: curso.value
    });

    localStorage.setItem("alunos", JSON.stringify(alunos));

    alert("Aluno cadastrado!");
    formCadastro.reset();
};
