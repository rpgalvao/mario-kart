const player1 = {
    NOME: "Mário",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0
}

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0
}

async function rollDice() {
    return Math.floor((Math.random() * 6)) + 1;
}

async function getRandomBlock() {
    let random = Math.random();
    let result;
    switch (true) {
        case random < 0.33:
            result = "RETA";
            break;
        case random < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
            break;
    }
    return result;
}

async function logDiceResult(characterName, block, diceResult, attributes) {
    console.log(`${characterName} 🎲 jogou um dado de ${block} ${diceResult} + ${attributes} = ${diceResult + attributes}`);
}

async function declareWinner(character1, character2) {
    console.log("Resultado final:");
    console.log(`${character1.NOME} - ${character1.PONTOS} pontos`);
    console.log(`${character2.NOME} - ${character2.PONTOS} pontos`);

    if (character1.PONTOS > character2.PONTOS) {
        console.log(`\n${character1.NOME} venceu a corrida. Parabéns!! 🏆`);
    } else if (character2.PONTOS > character1.PONTOS) {
        console.log(`\n${character2.NOME} venceu a corrida. Parabéns!! 🏆`);
    } else {
        console.log("A corrida terminou empatada!");
    }
}

async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁Rodada ${round}:`);

        // Sortear os blocos
        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`)

        // Rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        // Teste de habilidades
        let totalSkillTest1 = 0;
        let totalSkillTest2 = 0;
        if (block === "RETA") {
            totalSkillTest1 = diceResult1 + character1.VELOCIDADE;
            totalSkillTest2 = diceResult2 + character2.VELOCIDADE;
            logDiceResult(character1.NOME, 'velocidade', diceResult1, character1.VELOCIDADE);
            logDiceResult(character2.NOME, 'velocidade', diceResult2, character2.VELOCIDADE);
        }

        if (block === "CURVA") {
            totalSkillTest1 = diceResult1 + character1.MANOBRABILIDADE;
            totalSkillTest2 = diceResult2 + character2.MANOBRABILIDADE;
            logDiceResult(character1.NOME, 'manobrabilidade', diceResult1, character1.MANOBRABILIDADE);
            logDiceResult(character2.NOME, 'manobrabilidade', diceResult2, character2.MANOBRABILIDADE);
        }

        if (block === "CONFRONTO") {
            let powerResult1 = diceResult1 + character1.PODER;
            let powerResult2 = diceResult2 + character2.PODER;
            console.log(`${character1.NOME} confrontou ${character2.NOME} 🥊`);

            logDiceResult(character1.NOME, 'confronto', diceResult1, character1.PODER);
            logDiceResult(character2.NOME, 'confronto', diceResult2, character2.PODER);

            if (powerResult1 > powerResult2 && character2.PONTOS > 0) {
                console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu um ponto.`);
                character2.PONTOS--;
            }

            if (powerResult2 > powerResult1 && character1.PONTOS > 0) {
                console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu um ponto.`);
                character1.PONTOS--;
            }

            if (powerResult1 === powerResult2) {
                console.log("Confronto empatado. Nenhum jogador perdeu pontos!");
            }
        }

        if (totalSkillTest1 > totalSkillTest2) {
            console.log(`${character1.NOME} ganhou um ponto!`);
            character1.PONTOS++;
        } else if (totalSkillTest2 > totalSkillTest1) {
            console.log(`${character2.NOME} ganhou um ponto!`);
            character2.PONTOS++;
        }

        console.log("------------------------------------");
    }
}

(async function main() {
    const newLocal = "";
    console.log(`🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`);
    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
})();