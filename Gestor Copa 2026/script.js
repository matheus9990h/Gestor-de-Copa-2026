// script.js

// ===============================
// FUNÇÃO 1 -> CALCULAR PORCENTAGEM
// ===============================
function calcularPorcentagem(total, coladas){

    let porcentagem = (coladas / total) * 100;

    return porcentagem.toFixed(1);
}


// ===============================
// FUNÇÃO 2 -> CALCULAR FALTANTES
// ===============================
function calcularFaltantes(total, coladas){

    let faltantes = total - coladas;

    return faltantes;
}


// ======================================
// FUNÇÃO 3 -> GERAR STATUS MOTIVACIONAL
// ======================================
function gerarStatusMensagem(porcentagem){

    if(porcentagem < 50){
        return "📘 O álbum está no início, bora trocar!";
    }

    else if(porcentagem >= 50 && porcentagem < 100){
        return "🔥 Falta pouco! Mais da metade já foi!";
    }

    else{
        return "🏆 ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}


// ======================================
// DESAFIO EXTRA -> CALCULAR CUSTO
// ======================================
function calcularCustoEstimado(faltantes){

    let pacotesNecessarios = Math.ceil(faltantes / 5);

    let valor = pacotesNecessarios * 5;

    return valor.toFixed(2);
}


// ======================================
// FUNÇÃO PRINCIPAL
// ======================================
function atualizarPainel(){

    // CAPTURANDO DADOS
    let total = Number(document.getElementById("totalFigurinhas").value);

    let coladas = Number(document.getElementById("figurinhasColadas").value);

    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);

    // VALIDAÇÃO
    if(total <= 0 || coladas < 0){

        document.getElementById("resultado").innerHTML =
        "❌ Digite valores válidos.";

        return;
    }

    // INVOCANDO FUNÇÕES
    let porcentagem = calcularPorcentagem(total, coladas);

    let faltantes = calcularFaltantes(total, coladas);

    let mensagem = gerarStatusMensagem(porcentagem);

    let custo = calcularCustoEstimado(faltantes);

    // EXIBINDO RESULTADOS
    document.getElementById("resultado").innerHTML = `
        <p>📊 <strong>Progresso:</strong> ${porcentagem}%</p>

        <p>🧩 <strong>Figurinhas faltantes:</strong> ${faltantes}</p>

        <p>🔁 <strong>Figurinhas repetidas:</strong> ${repetidas}</p>

        <p>💰 <strong>Custo estimado:</strong> R$ ${custo}</p>

        <hr>

        <p>${mensagem}</p>
    `;
}