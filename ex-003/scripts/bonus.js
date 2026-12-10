// ==========================================================================
// Desafio Bónus: Adivinha o Número
// ==========================================================================

// 1. o jogo
function jogar() {
    // número secreto de 1 a 100 (vamos perceber esta linha mais tarde)
    const segredo = Math.floor(Math.random() * 100) + 1;

    let tentativas = 0;
    let palpite;

    do {
        const resposta = prompt("Vamos ver se consegues adivinhar o número (1 a 100):");

        // se carregarem em cancelar, mostra o segredo e termina
        if (resposta === null) {
            console.log(`Oh!Desististe. O número secreto era ${segredo}.`);
            return;
        }

        palpite = Number(resposta);

        if (resposta.trim() === "" || Number.isNaN(palpite)) {
            console.log("Isso não é um número.");
            continue;
        }

        tentativas++;

        // dar a pista
        if (palpite < segredo) {
            console.log(`${palpite}: O número secreto é maior. Tente Novamente`);
        } else if (palpite > segredo) {
            console.log(`${palpite}: O número secreto é menor. Tente Novamente`);
        }
    } while (palpite !== segredo);

    // 2. acertou
    console.log(` Parabens! Acertaste O número era ${segredo}. Foi necessario ${tentativas} tentativa(s).`);
}

// 3. começar o jogo
jogar();