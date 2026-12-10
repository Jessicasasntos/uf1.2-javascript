// ==========================================================================
// A Hiace para o Interior
// ==========================================================================

// 1. perguntar o destino
const codigo = prompt("Qual o seu destino pretendido? R: 1 Assomada, 2 Tarrafal, 3 Pedra Badejo, 4 Cidade Velha");

// 2. variáveis 
let nomeDestino = "";
let preco = 0;

// 3. Escolha do destino usando switch
switch (codigo) {
    case "1":
        nomeDestino = "Assomada";
        preco = 250;
        break;
    case "2":
        nomeDestino = "Tarrafal";
        preco = 500;
        break;
    case "3":
        nomeDestino = "Pedra Badejo";
        preco = 200;
        break;
    case "4":
        nomeDestino = "Cidade Velha";
        preco = 100;
        break;
    default:
        console.log("Esse destino não existe.");
}

// 4. Apresentando o destino e o valor correspondente 
console.log(`Escolheste o código ${codigo}, que corresponde ao destino ${nomeDestino}.`);
console.log(`Preço: ${preco} escudos`);

// 5. Perguntando os dados do passageiro
const idadeTexto = prompt("Qual é a idade do passageiro?");
const horaTexto = prompt("A que horas é a viagem? (0 a 23)");
const bagagem = prompt("Leva bagagem grande? (S/N)");

// 6. Converte a idade e a hora para número
const idade = Number(idadeTexto);
const hora = Number(horaTexto);
console.log(`Idade: ${idade}`);
console.log(`Hora: ${hora}`);
console.log(`Bagagem: ${bagagem}`);

// 7. Valida a idade e a hora
if (
    idadeTexto === null ||
    idadeTexto.trim() === "" ||
    Number.isNaN(idade) ||
    idade < 0
) {
    console.log("Por favor corrige a idade.");
} else if (
    horaTexto === null ||
    horaTexto.trim() === "" ||
    Number.isNaN(hora) ||
    hora < 0 ||
    hora > 23
) {
    console.log("A hora tem de ser um número de 0 a 23.");
} else {
     let tarifa = "";  //Tarrifa pela idade
    let total = 0;

    if (idade < 5) {
        tarifa = "Grátis";
        total = 0;
    } else if (idade < 12 || idade >= 65) {
        tarifa = "Metade do preço";
        total = preco / 2;
    } else {
        tarifa = "Normal";
        total = preco;
    }

    // 8. bagagem grande: mais 100 escudos
    if (bagagem === "s") {
        total = total + 100;
    }

    // 10. viagem noturna: mais 50 escudos
    const noturna = hora >= 19 || hora < 6;

    if (noturna) {
        total = total + 50;
    }
    // 9. Mostrar o recibo
    console.log("===== Recibo da viagem pretendida=====");
    console.log(`Destino: ${nomeDestino}`);
    console.log(`Hora: ${hora}h`);
    console.log(`Tarifa: ${tarifa}`);
    console.log(`Bagagem grande: ${bagagem === "s" ? "Sim" : "Não"}`);
    console.log(`Viagem noturna: ${noturna ? "Sim" : "Não"}`);
    console.log(`Total: ${total} escudos`);
}