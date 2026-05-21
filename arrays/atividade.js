const alunos = [
    {
        nome: 'Ana',
        idade: 20,
        curso: 'Engenharia de Software',
        nota: 8.5
    },
    {
        nome: 'Rogério',
        idade: 22,
        curso: 'Cálculo',
        nota: 9.5
    },
    {
        nome: 'Andréa',
        idade: 28,
        curso: 'Front-end',
        nota: 8.7
    },
    {
        nome: 'Paulo',
        idade: 27,
        curso: 'Web Development',
        nota: 10.0
    },
];

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >= 7 ? "Aprovado" : 'Revisar Conteúdo';

    listaAlunos.innerHTML += `
    <div class="card">
        <h2>${aluno.nome}</h2> 
        <p><strong>idade:</strong> ${aluno.idade}</p>
        <p><strong>curso:</strong> ${aluno.curso}</p>
        <p><strong>nota:</strong> ${aluno.nota}</p>
        <p><strong>Situação:</strong> ${situacao}</p>
    </div>
    `;
})
