// // OBJETOS

// const produto = {
//     //chave: valor, -> característica: valor;
//     nome: "Mouse Gamer",
//     preco: 89.99,
//     categoria: "Informática"
// }

// console.log(produto);
// console.log(produto.nome);

// // ARRAYS
// // const nomes = [1, 4.5, 'texto', true, [], {}]
// // Uma lista guarda as informções em indices --> 0, ...

// const nomes = ["Ana", "Carlos", "Andréa", "Rogério"];

// console.log(nomes);
// console.log(nomes[2])

const produtos = [
    {
        nome: "Teclado Mecânico",
        preco: 199.90,
        categoria: "Informática"
    },
    {
        nome: "Cadeira Gamer",
        preco: 899.90,
        categoria: "Móveis"
    },
    {
        nome: "Monitor 144hz",
        preco: 799.90,
        categoria: "Informática"
    }
];

produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`) 
})

// DOM -> Dovcument Object Model

// const listaProdutos = document.createElement('div')
// const listaProdutos = document.addEventListener('click', () => ())
const listaProdutos = document.getElementById('lista-produtos')
// const listaProdutos = document.getElementByIdClassName('classe')
// const listaProdutos = document.querySelector('p #lista-produtos .classe')
// const listaProdutos = document.createElementByTagName('div')

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
    <div class="card">
       <h2>${produto.nome}</h2> 
       <p><strong>Preço:</strong> R$ ${produto.preco.toFixed(2)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
    </div>
    `;
})