// Variável global para armazenar histórico
let historicoCalculos = [];

// Função principal que calcula o rank do jogador
function calcularRank() {
    // Obtém os valores dos inputs
    const vitorias = parseInt(document.getElementById('vitorias').value);
    const derrotas = parseInt(document.getElementById('derrotas').value);
    
    // Validação dos inputs usando estruturas de decisão
    if (isNaN(vitorias) || isNaN(derrotas) || vitorias < 0 || derrotas < 0) {
        alert('❌ Por favor, insira números válidos (maiores ou iguais a zero)!');
        return;
    }
    
    // Chama a função que determina o rank e retorna o resultado para uma variável
    const resultado = determinarRank(vitorias, derrotas);
    
    // Exibe o resultado na tela
    exibirResultado(resultado);
    
    // Adiciona ao histórico
    adicionarAoHistorico(vitorias, derrotas, resultado);
}

// Função que recebe vitórias e derrotas como parâmetros e retorna o rank
function determinarRank(vitorias, derrotas) {
    // Calcula o saldo (vitórias - derrotas) usando operadores
    const saldoVitorias = vitorias - derrotas;
    let nivel = '';
    
    // Estruturas de decisão para determinar o nível baseado nas vitórias
    if (vitorias < 10) {
        nivel = 'Ferro';
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = 'Bronze';
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = 'Prata';
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = 'Ouro';
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = 'Diamante';
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = 'Lendário';
    } else if (vitorias >= 101) {
        nivel = 'Imortal';
    }
    
    // Retorna um objeto com todas as informações
    return {
        saldo: saldoVitorias,
        nivel: nivel,
        vitorias: vitorias,
        derrotas: derrotas
    };
}

// Função para exibir o resultado na tela
function exibirResultado(resultado) {
    const resultadoDiv = document.getElementById('resultado');
    
    // Mensagem conforme especificado no objetivo
    const mensagem = `O Herói tem de saldo de ${resultado.saldo} e está no nível de ${resultado.nivel}`;
    
    // Define a classe CSS baseada no nível para estilização
    const classeNivel = `nivel-${resultado.nivel.toLowerCase()}`;
    
    resultadoDiv.innerHTML = `
        <div class="info-rank">
            <h2>🏆 ${resultado.nivel}</h2>
            <p>${mensagem}</p>
            <div style="margin-top: 15px; font-size: 0.9em; opacity: 0.8;">
                <span>📈 Vitórias: ${resultado.vitorias}</span> | 
                <span>📉 Derrotas: ${resultado.derrotas}</span>
            </div>
        </div>
    `;
    
    // Remove classes anteriores e adiciona a nova classe
    resultadoDiv.className = `resultado ${classeNivel} show`;
}

// Função para adicionar cálculo ao histórico
function adicionarAoHistorico(vitorias, derrotas, resultado) {
    const agora = new Date().toLocaleString('pt-BR');
    
    historicoCalculos.push({
        data: agora,
        vitorias: vitorias,
        derrotas: derrotas,
        saldo: resultado.saldo,
        nivel: resultado.nivel
    });
    
    atualizarHistorico();
}

// Função para atualizar a exibição do histórico usando laços de repetição
function atualizarHistorico() {
    const historicoLista = document.getElementById('historico-lista');
    historicoLista.innerHTML = '';
    
    // Laço de repetição for para exibir os últimos 5 cálculos
    const ultimosCalculos = historicoCalculos.slice(-5).reverse();
    
    for (let i = 0; i < ultimosCalculos.length; i++) {
        const item = ultimosCalculos[i];
        const div = document.createElement('div');
        div.className = 'historico-item';
        div.innerHTML = `
            <strong>${item.nivel}</strong> - Saldo: ${item.saldo} 
            (V: ${item.vitorias} | D: ${item.derrotas}) 
            <small>- ${item.data}</small>
        `;
        historicoLista.appendChild(div);
    }
    
    // Se não houver histórico, exibe mensagem
    if (historicoCalculos.length === 0) {
        historicoLista.innerHTML = '<p style="text-align: center; color: #999;">Nenhum cálculo realizado ainda.</p>';
    }
}

// Função para limpar o histórico
function limparHistorico() {
    if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
        historicoCalculos = [];
        atualizarHistorico();
    }
}

// Event Listeners - Permite calcular pressionando Enter nos inputs
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('vitorias').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            calcularRank();
        }
    });

    document.getElementById('derrotas').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            calcularRank();
        }
    });

    // Inicializa o histórico vazio
    atualizarHistorico();
});