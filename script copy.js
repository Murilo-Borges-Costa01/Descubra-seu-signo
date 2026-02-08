const btn = document.querySelector('#btn');
const resultado = document.querySelector('#resultado');
const tirar = document.querySelector('.tirar');

function verificarSigno() {
const mes = document.querySelector('#mes').value;
const nome = document.querySelector('#nome').value;
const dia = document.querySelector('#dia').value;

// Talves retirar



// Capricórnio
if(mes === 'dezembro' || mes === 'janeiro' && dia <= 22 && dia >=19) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Capricórnio!`;
}
// Aquário
else if(mes === 'janeiro' || mes === 'fevereiro' && dia <= 20 && dia >=18) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Aquário!`;
}
// Peixes
else if(mes === 'fevereiro' || mes === 'março' && dia >= 19 || dia === 20) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Peixes!`;
}
// Áries
else if(mes === 'março' || mes === 'abril' && dia >= 19 && dia <=  21) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Áries!`;
}
// Touro
else if(mes === 'abril' || mes === 'maio' && dia === 20) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Touro!`;
}
// Gêmeos
else if(mes === 'maio' || mes === 'junho' && dia >= 21 && dia <= 20) {
document.querySelector('#resultado').innerHTML = `Olá ${nome}, seu signo é Gêmeos!`;
}

tirar.style.display='none';
}

btn.addEventListener('click', verificarSigno);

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