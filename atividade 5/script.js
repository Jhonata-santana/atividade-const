const jogadores = [];
function adicionarPontuacao() {
    const nome = document.getElementById('nome').value;
    const pontos = parseInt(document.getElementById('pontos').value);
    if (nome && !isNaN(pontos)) {
        jogadores.push(`${nome}: ${pontos} pontos`);
        document.getElementById('nome').value = '';
        document.getElementById('pontos').value = '';
        atualizarClassificacao();
    } else {
        alert('Por favor, insira um nome e uma pontuação válida.');
    }
}
function atualizarClassificacao() {
    const listaClassificacao = document.getElementById('classificacao');
    listaClassificacao.innerHTML = '';
    jogadores.forEach(jogador => {
        const div = document.createElement('div');
        div.textContent = jogador;
        listaClassificacao.appendChild(div);
    });
}
document.getElementById('adicionar').addEventListener('click', adicionarPontuacao);
