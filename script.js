const alunos = [];

for (let i = 0; i < 3; i++) {
    alert(`Cadastro do ${i + 1}° aluno:`);
    
    const nome = prompt("Digite o nome do aluno:");
    const idade = parseInt(prompt("Digite a idade:"));
    const curso = prompt("Digite o curso:");
    const nota = parseFloat(prompt("Digite a nota (0 a 10):"));


    alunos.push({ nome, idade, curso, nota });
}

console.log("--- LISTA DE ALUNOS E RESULTADOS ---");


alunos.forEach(aluno => {

    const status = aluno.nota >= 7 ? "Aprovado" : "Reprovado";


    console.log(`Aluno: ${aluno.nome}`);
    console.log(`Curso: ${aluno.curso}`);
    console.log(`Nota: ${aluno.nota}`);
    console.log(`Situação: ${status}`);
    console.log("---------------------------");
});