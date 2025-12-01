const botaoAntes = document.getElementById('antes'); //getElementById pega o elemento pelo ID
const botaoDepois = document.getElementById('depois');
const itens = document.querySelectorAll('.item'); //querySelectorAll pega todos os elementos que possuem a classe item
const barras = document.querySelectorAll('.barra');
const numerosIndicadores = document.querySelector('.numeros');
const lista = document.querySelector('.lista');

let active = 0;
const totalItens = itens.length;
let tempo;


function atualizar(direcao) {
    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.barra.active').classList.remove('active');


    if (direcao > 0) {
        active = active + 1;
        
        if (active == totalItens) {
        active = 0;
        }
    }

    else if (direcao < 0) {
        active = active - 1;
        if (active < 0) {
            active = totalItens - 1;
        }
    }

    itens[active].classList.add('active');
    barras[active].classList.add('active');
    numerosIndicadores.textContent = '0' + (active + 1);  
    
}

clearInterval(tempo);
tempo = setInterval(() => {
    atualizar(1);
}, 3000);




botaoAntes.addEventListener('click', () => {
    atualizar(-1);
});

botaoDepois.addEventListener('click', () => {
    atualizar(1);
});

