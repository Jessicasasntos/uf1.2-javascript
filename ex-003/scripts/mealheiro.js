// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

// 1. Contar os dias da semana
function diasParaPoupar(objetivo, porDia) {
    let poupanca = 0;
    let dia = 0;

    while (poupanca < objetivo) {
        dia++;
        poupanca = poupanca + porDia;

        // nos dias 7, 14, 21... a avó dá 500 escudos
        if (dia % 7 === 0) {
            poupanca = poupanca + 500;
            console.log(`Somando a tua poupança + os 500 escudos avó dá: Semana ${dia / 7}: ${poupanca} escudos`);
        }
    }

    return dia;
}

// 2. Transformar dias em semanas e dias
function semanasEDias(dias) {
    const semanas = Math.floor(dias / 7);
    const diasQueSobram = dias % 7;

    return `${semanas} semana(s) e ${diasQueSobram} dia(s)`;
}

// 3. Perguntar até a resposta ser um número maior que 0
function pedirNumeroPositivo(pergunta) {
    let resposta;
    let numero;

    do {
        resposta = prompt(pergunta);

        if (resposta === null) {
            return 0;
        }

        numero = Number(resposta);
    } while (Number.isNaN(numero) || numero <= 0);

    return numero;
}
const preco = pedirNumeroPositivo("Quanto custa a viagem ao Carnaval do Mindelo?");
const porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia?");

if (preco === 0 || porDia === 0) {
    console.log("Cancelaste. Até à próxima!");
} else {
    const dias = diasParaPoupar(preco, porDia);
    console.log(`Precisas de ${dias} dias: ${semanasEDias(dias)}. para juntar todo o dinheiro da viagem`);
}