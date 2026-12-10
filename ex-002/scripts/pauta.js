// ==========================================================================
// a pauta da turma
// ==========================================================================

// 1. Pedir os dados do aluno
const nome = prompt("Como te chamas?");
const notaTexto = prompt("Qual é a tua nota final?");

// 2. Converter a nota para número
const nota = Number(notaTexto);

// 3. Validar a nota
if (
    notaTexto === null ||
    notaTexto.trim() === "" ||
    Number.isNaN(nota) ||
    nota < 0 ||
    nota > 20
) {
    console.log("A nota tem de ser um número de 0 a 20.");

// 4. Determinar a classificação
} else {17
    let classificacao = "";

    if (nota < 10) {
        classificacao = "Não aprovado";
    } else if (nota < 14) {
        classificacao = "Suficiente";
    } else if (nota < 16) {
        classificacao = "Bom";
    } else if (nota < 18) {
        classificacao = "Muito bom";
    } else {
        classificacao = "Excelente";
    }

// 5. Apresentar o resultado na console
    console.log(`Aluno: ${nome}`);
    console.log(`Nota: ${nota}`);
    console.log(`Classificação: ${classificacao}`);
}

// 6. Apresentar quantos valores faltam para 20V
 const faltam = 20 - nota;
    console.log(`Faltam ${faltam} valores para os 20.`);


// 7. ver se a nota é par com o %

    if (nota % 2 === 0) {
        console.log(`A nota ${nota} é um número par.`);
    } else {
        console.log(`A nota ${nota} é um número ímpar.`);
    }
