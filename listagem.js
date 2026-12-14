
let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let lista = document.getElementById("lista");

lista.innerHTML = "";

alunos.forEach(function(aluno) {
    lista.innerHTML += `
        <tr>
            <td>${aluno.nome}</td>
            <td>${aluno.ra}</td>
            <td>${aluno.curso}</td>
        </tr>
    `;
});
