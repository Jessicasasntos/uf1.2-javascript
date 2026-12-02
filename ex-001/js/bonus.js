
// ===============================================
// 1. Perguntar nome e ano de nascimento
// ===============================================
const anoAtual = 2026;

const nome = prompt("Como te chamas?");
const respostaAno = prompt("Em que ano nasceste?");

// ===============================================
// 2. Verificar os tipos de dados
// ===============================================
console.log(`typeof prompt: ${typeof respostaAno}`);

const anoNascimento = Number(respostaAno);

console.log(`typeof Number(...): ${typeof anoNascimento}`);

// ===============================================
// 3. Calcular e apresentar a idade
// ===============================================
const idade = anoAtual - anoNascimento;

console.log(`Olá, ${nome}! Este ano fazes ${idade} anos.`);

// ===============================================
// 4. Experiência: "dois mil"
// ===============================================
    /* 
     como esperava um numero como resposta e escrevi em texto ele interpreta string mas,
     o que conta é como declararamos o variavel e neste caso é numero logo, o Number("dois mil") 
     devolve NaN porque nao consegue converter essas palavras num numero.
    */