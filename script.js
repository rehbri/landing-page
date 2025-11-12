document.getElementById('leadForm').addEventListener('submit', function(event) {
    // Previne o comportamento padrão de envio do formulário
    event.preventDefault();

    // Obtém os valores dos campos
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const messageArea = document.getElementById('formMessage');

    // Simula o processamento dos dados
    if (name && email) {
        messageArea.textContent = 'Obrigado pelo seu interesse, ' + name + '! Em breve entraremos em contato.';
        messageArea.style.color = 'green';
        // Limpa o formulário
        this.reset();
    } else {
        messageArea.textContent = 'Por favor, preencha todos os campos.';
        messageArea.style.color = 'red';
    }
});