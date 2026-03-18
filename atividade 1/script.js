function calcularMedia() {
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Por favor, preencha todas as notas corretamente.");
        return;
    }
    const media = (nota1 + nota2 + nota3) / 3;
    if (media >= 7) {
        alert("Sua média foi: " + media.toFixed(2) + " - Aprovado!");
    } else {
        alert("Sua média foi: " + media.toFixed(2) + " - Reprovado.");
    }
}