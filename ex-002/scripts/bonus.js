// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================

// 1. Solicitar  o ano
const anoTexto = prompt("Escreve um ano:");
const ano = Number(anoTexto);

// 2. Validar o ano
if (anoTexto === null || anoTexto.trim() === "" || Number.isNaN(ano)) {
    console.log("Isso não é um ano válido.");
} else {
    // 3. Analisar se é bissexto
    const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

    // 4. Uzar o operador ternario para saber os dias do ano
    const dias = bissexto ? 366 : 365;

    // 5. Apresentar o resultado
    console.log(`${ano} ${bissexto ? "é" : "não é"} bissexto.`);
    console.log(`O ano ${ano} tem ${dias} dias.`);
}