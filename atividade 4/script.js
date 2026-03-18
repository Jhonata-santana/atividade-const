const LIMITE_FRETE_GRATIS = 150;

function verificarFrete() {
    const valor = parseFloat(document.getElementById("valorCompra").value);
    const painel = document.getElementById("resultado");
    if (isNaN(valor)) {
        painel.innerText = "Digite um valor válido.";
        return;
    }
    if (valor >= LIMITE_FRETE_GRATIS) {
        painel.style.color = "green";
        painel.innerText = "Parabéns! Frete Grátis liberado.";
    } else {
        const faltam = LIMITE_FRETE_GRATIS - valor;
        painel.style.color = "orange";
        painel.innerText = `Frete: R$ 20,00. Faltam R$ ${faltam.toFixed(2)} para frete grátis.`;
    }
}