// ===== Scroll suave para links internos =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      window.scrollTo({
        top: target.offsetTop - 60, // ajusta para não ficar atrás do header
        behavior: 'smooth'
      });
    }
  });
});

// ===== Animação de entrada dos cards =====
const cards = document.querySelectorAll('.project-card');

function revelarCards() {
  const windowTop = window.scrollY + window.innerHeight * 0.85;
  cards.forEach(card => {
    if(windowTop > card.offsetTop){
      card.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revelarCards);
revelarCards(); // executa ao carregar a página

// ===== Formulário de voluntário =====
const form = document.getElementById('formCadastro');
if(form){
  const mensagem = document.getElementById('mensagem');

  form.addEventListener('submit', function(e){
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const cep = document.getElementById('cep').value.trim();
    const area = document.getElementById('area').value;

    if(!nome || !email || !cpf || !telefone || !cep || !area){
      mensagem.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      mensagem.style.color = '#b91c1c'; // vermelho
      return;
    }

    mensagem.textContent = 'Cadastro enviado com sucesso! 🎉';
    mensagem.style.color = '#16a34a'; // verde

    form.reset();

    setTimeout(() => {
      window.location.href = "obrigado.html"; // redireciona após 2s
    }, 2000);
  });

  // ===== Máscaras de Input =====
  function aplicarMascara(input, func){
    input.addEventListener('input', e => {
      e.target.value = func(e.target.value);
    });
  }

  // CPF
  aplicarMascara(document.getElementById('cpf'), valor => {
    valor = valor.replace(/\D/g,"");
    valor = valor.replace(/(\d{3})(\d)/,"$1.$2");
    valor = valor.replace(/(\d{3})(\d)/,"$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/,"$1-$2");
    return valor;
  });

  // Telefone
  aplicarMascara(document.getElementById('telefone'), valor => {
    valor = valor.replace(/\D/g,"");
    valor = valor.replace(/^(\d{2})(\d)/g,"($1) $2");
    valor = valor.replace(/(\d{5})(\d{4})$/,"$1-$2");
    return valor;
  });

  // CEP
  aplicarMascara(document.getElementById('cep'), valor => {
    valor = valor.replace(/\D/g,"");
    valor = valor.replace(/^(\d{5})(\d)/,"$1-$2");
    return valor;
  });
}
