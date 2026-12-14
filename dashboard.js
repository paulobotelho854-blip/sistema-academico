
let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

document.getElementById("totalAlunos").textContent = alunos.length;
