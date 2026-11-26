
// Busca o formulário pelo ID que criamos no HTML
const formulario = document.getElementById("Formulario");

// Busca o espaço onde vamos mostrar as mensagens
const mensagem = document.getElementById("mensagem");

// Quando o formulário for enviado, executa esta função
formulario.addEventListener("submit", function(event) {

    // Impede que a página atualize ao enviar o formulário
    event.preventDefault();

    // Pega o texto digitado no campo da cidade
    const cidade = document.getElementById("cidade").value.trim();

    // Pega o horário de saída
    const saida = document.getElementById("saida").value;

    // Pega o horário de retorno
    const retorno = document.getElementById("retorno").value;

    // Verifica se algum campo está vazio
    if (cidade === "" || saida === "" || retorno === "") {

        // Mostra uma mensagem caso falte alguma informação
        mensagem.textContent = "Preencha todos os campos!";

        // Interrompe o código
        return;
    }

    // Verifica se o horário de retorno é depois da saída
    if (retorno <= saida) {

        // Mostra um aviso se os horários estiverem incorretos
        mensagem.textContent = "O retorno precisa ser depois da saída!";

        // Interrompe o código
        return;
    }

    // Se tudo estiver correto, mostra a confirmação
    mensagem.textContent = "Dados preenchidos corretamente!";

});
