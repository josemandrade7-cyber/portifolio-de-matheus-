// script.js

// Função para rolar a página até a seção de contato
function scrollToContato() {
    const contatoSection = document.getElementById('contato');
    contatoSection.scrollIntoView({ behavior: 'smooth' });
  }
  
  // Enviar formulário e mostrar mensagem de confirmação
  document.getElementById('formContato').addEventListener('submit', function(event) {
    event.preventDefault(); // Previne o envio padrão
  
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const confirmacao = document.getElementById('mensagemConfirmacao');
  
    if (nome === '' || email === '' || mensagem === '') {
      confirmacao.textContent = 'Por favor, preencha todos os campos.';
      confirmacao.style.color = 'red';
      return;
    }
  
    // Aqui você pode fazer o envio via API ou email
    // Por enquanto só mostra a mensagem
  
    confirmacao.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
    confirmacao.style.color = '#60a5fa';
  
    // Limpa o formulário
    this.reset();
  });
  