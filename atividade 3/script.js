const LIMITE = 100;
let atual = 0;
function entrar() {
    const display = document.getElementById("status");
    const botao = document.getElementById("btn");
    if (atual < LIMITE) {
        atual++;
        display.textContent = `${atual} / ${LIMITE}`;
    }
    if (atual === LIMITE) {
        botao.disabled = true;
        botao.innerText = "Servidor Lotado";
    }
}