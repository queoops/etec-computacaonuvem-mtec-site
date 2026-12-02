function validarEmail(email) {
  const valor = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

const form = document.querySelector('form');
const status = document.querySelector('#status');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const { nome, email, mensagem } = form.elements;
  const campos = [
    [nome, nome.value.trim() ? '' : 'Informe seu nome.'],
    [email, validarEmail(email.value) ? '' : 'Informe um e-mail válido.'],
    [mensagem, mensagem.value.trim() ? '' : 'Escreva uma mensagem.']
  ];
  for (const [campo, erro] of campos) {
    document.querySelector('#erro-' + campo.id).textContent = erro;
    campo.setAttribute('aria-invalid', String(Boolean(erro)));
  }
  const incorreto = campos.find(([, erro]) => erro);
  if (incorreto) {
    status.textContent = 'Revise os campos destacados.';
    incorreto[0].focus();
    return;
  }
  status.textContent = 'Formulário validado. Mensagem não enviada.';
  form.reset();
});
