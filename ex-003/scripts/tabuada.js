// ==========================================================================
// A TABUADA
// ==========================================================================

// 1. Tabuada de um número qualquer
function mostrarTabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

// 2. Somar os resultados dessa tabuada
function somarTabuada(numero) {
    let soma = 0;

    for (let i = 1; i <= 10; i++) {
        soma = soma + numero * i;
    }

    return soma;
}

// 3. apresentar só os resultados pares dessa tabuada
function mostrarResultadosPares(numero) {
    for (let i = 1; i <= 10; i++) {
        const resultado = numero * i;

        if (resultado % 2 !== 0) {
            continue;
        }

        console.log(resultado);
    }
}

// 4. Perguntar até a resposta ser um número inteiro de 1 a 10
function pedirNumeroDe1a10() {
    let resposta;
    let numero;

    do {
        resposta = prompt("Que tabuada querem ver? (1 a 10)");

        if (resposta === null) {
            return 0;
        }

        numero = Number(resposta);
    } while (!Number.isInteger(numero) || numero < 1 || numero > 10);

    return numero;
}

const numero = pedirNumeroDe1a10();

if (numero !== 0) {
    mostrarTabuada(numero);
    console.log(`A soma da tabuada escolhida: ${numero}, é ${somarTabuada(numero)}.`);
    console.log(" Os resultados pares dessa tabuada são:");
    mostrarResultadosPares(numero);
} else {
    console.log("Cancelaste. Até à próxima!");
}