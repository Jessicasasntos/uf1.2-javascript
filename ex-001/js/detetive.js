// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";
let nomeproduto = "Arroz"; // O espaçamento entre nome e produto //
let precoQuilo = 150;
let quilos2 = precoQuilo * 2; // Em javaScript não podemos colocar o numero (2) a frente do variavel //

console.log(`${nomeLoja}: ${nomeproduto} a ${precoQuilo} escudos o quilo.`); // na variavel nomeproduto, o produto
//  foi declarado com letra minusculo entao deve ser chamado como foi declarado e o erro se repete em precoQuilo//

let stock = 40; //um variavel declarado como const nao pode alterar o valor posteriormente entao substitui (const para let)//
stock = stock - 5;
console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = 3; // Os valores numericos nao devem ficar entre "", pois o sistema interpreta-o como texto // 

let total = precoQuilo + quantidade; // para saber o valor total deveriamos fazer a multiplicacao do preco em relacao a o que temos // 
console.log(`3 quilos custam ${total} escudos.`);

let emPromocao = "false";
console.log(typeof emPromocao);



// resultado no consale 
//  detetive.js:16  Mercearia da Tia Lena: Arroz a 150 escudos o quilo.
// detetive.js:16   Ficaram 35 sacos de arroz.
// detetive.js:21   3 quilos custam 153 escudos.
// detetive.js:24   string //