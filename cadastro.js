document.getElementById("formCadastro").addEventListener("submit", function(e) {
    e.preventDefault();

    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    let aluno = {
        nome: document.getElementById("nome").value,
        ra: document.getElementById("ra").value,
        curso: document.getElementById("curso").value
    };

    alunos.push(aluno);

    localStorage.setItem("alunos", JSON.stringify(alunos));

    alert("Aluno cadastrado com sucesso!");
    window.location.href = "listagem.html";
});
