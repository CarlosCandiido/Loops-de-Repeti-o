// // let inicializador = 0
// // for (inicializador; condicao; incrementador) {
// // }
// let produtos = ["Refrigerante", "Frango", "Ovos", "Biscoito", "Água"]

// for (let i = 0; i < 5; i++) {
//     console.log(produtos[i])
// }


// let alunos = [
//     {
//         id: 1,
//         nome: "Candido",
//         curso: "Desenvolvimento Fullstack"
//     },
//     {
//         id: 2,
//         nome: "Adriano",
//         curso: "Desenvolvimento Fullstack"
//     },
//     {
//         id: 3,
//         nome: "William",
//         curso: "Desenvolvimento Fullstack"
//     },
//     {
//         id: 4,
//         nome: "Robson",
//         curso: "Desenvolvimento Fullstack"
//     },
//     {
//         id: 5,
//         nome: "José",
//         curso: "Finanças"
//     }
// ]

// for (let i = 0; i <= alunos.length; i++) {
//     let index = i - 1
//     console.log(alunos[i])
// }


//Tabuada

// const numeroTeste = prompt("Digite aqui seu número");

// for (let i = 1; i <= 10; i++) {
//     console.log(`${numeroTeste} x ${i} = ${numeroTeste * i}`)
// }


// let senha = prompt ("Digite a senha")

// while (senha !== "admin123") {
//     senha = prompt ("Digite a senha correta")
// }

// let i = 0

// while (i < 10) {
//     console.log (`i é igual a ${i}`)
//     i++
// }

// for(; i<20;) {
//     console.log (`O i do for é igual a ${i}`)
//     i++
// }

let precoProd = Number(prompt ("Digite o valor"))
let cor = prompt("Digite a cor da etiqueta").toLowerCase()
const coresVálidas = ["verde","amarelo","azul","vermelho"]

while (!coresVálidas.includes(cor)) {  
    cor = prompt ("Digite uma cor válida").toLowerCase()
}

switch (cor) {
    case "verde":{
        const ValorFinal = precoProd * 0.9;
        console.log(`Seu desconto é de 10% e o valor ficou ${ValorFinal}`)
        break;}
    case "amarelo":{
        const ValorFinal = precoProd * 0.8
        console.log(`Seu desconto é de 20% e o valor ficou ${ValorFinal}`)
        break;}
    case "azul":{
        const ValorFinal = precoProd * 0.7
        console.log(`Seu desconto é de 30% e o valor ficou ${ValorFinal}`)
        break;}
    case "vermelho":{
        const ValorFinal = precoProd * 0.6
        console.log(`Seu desconto é de 40% e o valor ficou ${ValorFinal}`)
        break;}
}

