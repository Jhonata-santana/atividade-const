const INCREMENTO = 10;
let velocidadeAtual = 0; 
function iniciarJogo() {
    const display = document.getElementById("display-velocidade");
    velocidadeAtual += INCREMENTO;
    display.textContent = velocidadeAtual + " km/h";
    console.log("Velocidade atual: " + velocidadeAtual);
}