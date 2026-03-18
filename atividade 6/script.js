const MIN_AGE = 18;
function validateAge(age) {
    return age >= MIN_AGE;
}
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const ageInput = document.getElementById('age').value;
    const messageElement = document.getElementById('message');
    if (validateAge(Number(ageInput))) {
        messageElement.textContent = "Cadastro realizado com sucesso!";
        messageElement.style.color = "green";
    } else {
        messageElement.textContent = "Você deve ter pelo menos 18 anos para se cadastrar.";
        messageElement.style.color = "red";
    }
});
