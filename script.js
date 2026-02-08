const btn = document.querySelector('#btn');
const resultado = document.querySelector('#resultado');
const tirar = document.querySelector('.tirar');

function verificarSigno(event) {
    // Evitar que a página seja recarregada ao clicar no botão, o que é o comportamento padrão de um formulário.
     event.preventDefault();
    // toLowerCase() serve para deixar tudo em letra minúscula, assim o usuário pode escrever o mês com letra maiúscula ou minúscula e o programa vai entender.
  const mes = document.querySelector('#mes').value.toLowerCase();
  const nome = document.querySelector('#nome').value;
  const dia = Number(document.querySelector('#dia').value);

  if (
    (mes === 'dezembro' && dia >= 22) ||
    (mes === 'janeiro' && dia <= 19)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Capricórnio!`;
  }

  else if (
    (mes === 'janeiro' && dia >= 20) ||
    (mes === 'fevereiro' && dia <= 18)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Aquário!`;
  }

  else if (
    (mes === 'fevereiro' && dia >= 19) ||
    (mes === 'março' && dia <= 20)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Peixes!`;
  }

  else if (
    (mes === 'março' && dia >= 21) ||
    (mes === 'abril' && dia <= 19)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Áries!`;
  }

  else if (
    (mes === 'abril' && dia >= 20) ||
    (mes === 'maio' && dia <= 20)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Touro!`;
  }

  else if (
    (mes === 'maio' && dia >= 21) ||
    (mes === 'junho' && dia <= 20)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Gêmeos!`;
  }

  else if (
    (mes === 'junho' && dia >= 21) ||
    (mes === 'julho' && dia <= 22)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Câncer!`;
  }

  else if (
    (mes === 'julho' && dia >= 23) ||
    (mes === 'agosto' && dia <= 22)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Leão!`;
  }

  else if (
    (mes === 'agosto' && dia >= 23) ||
    (mes === 'setembro' && dia <= 22)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Virgem!`;
  }

  else if (
    (mes === 'setembro' && dia >= 23) ||
    (mes === 'outubro' && dia <= 22)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Libra!`;
  }

  else if (
    (mes === 'outubro' && dia >= 23) ||
    (mes === 'novembro' && dia <= 21)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Escorpião!`;
  }

  else if (
    (mes === 'novembro' && dia >= 22) ||
    (mes === 'dezembro' && dia <= 21)
  ) {
    resultado.innerHTML = `Olá ${nome}, seu signo é Sagitário!`;
  }

  else {
    resultado.innerHTML = 'Data inválida 😕';
  }

  tirar.style.display = 'none';
}

btn.addEventListener('click', verificarSigno);

// ♑ Capricórnio
// 22 de dezembro a 19 de janeiro
// ♒ Aquário
// 20 de janeiro a 18 de fevereiro
// ♓ Peixes
// 19 de fevereiro a 20 de março
// ♈ Áries
// 21 de março a 19 de abril
// ♉ Touro
// 20 de abril a 20 de maio
// ♊ Gêmeos
// 21 de maio a 20 de junho
// ♋ Câncer
// 21 de junho a 22 de julho
// ♌ Leão
// 23 de julho a 22 de agosto
// ♍ Virgem
// 23 de agosto a 22 de setembro
// ♎ Libra
// 23 de setembro a 22 de outubro
// ♏ Escorpião
// 23 de outubro a 21 de novembro
// ♐ Sagitário
// 22 de novembro a 21 de dezembro