if (sessionStorage.getItem("login") !== "ok") {
    location.href = "index.html";
}

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

alunos.forEach(aluno => {
    lista.innerHTML += `
        <tr>
            <td>${aluno.nome}</td>
            <td>${aluno.ra}</td>
            <td>${aluno.curso}</td>
        </tr>
    `;
});
