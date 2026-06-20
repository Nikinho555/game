var contador = 0;
var resultado = document.getElementById("resultado");
var nivel = document.getElementById("nivel");

const musica = new Audio("maksymmalko-game-minecraft-gaming-background-music-402451.mp3");
musica.loop = true;

document.getElementById("btnClick").addEventListener("click", function () {

    if (contador === 0) {
        musica.play();
    }

    contador++;
    document.getElementById("txtContador").value = contador;

    if (contador == 1) {
        nivel.value = 1;

    } else if (contador == 50) {
        resultado.textContent = "Parabéns, nível 2";
        nivel.value = 2;

        setTimeout(function () {
            resultado.textContent = "";
        }, 1500);

    } else if (contador == 100) {
        resultado.textContent = "Nível 3 alcançado, tá indo bem!!";
        nivel.value = 3;

        setTimeout(function () {
            resultado.textContent = "";
        }, 3000);
    }
});

var contagem = document.getElementById("contagem");
var botao = document.querySelector(".button");

contagem.textContent = "3";

setTimeout(function () {
    contagem.textContent = "2";
}, 1000);

setTimeout(function () {
    contagem.textContent = "1";
}, 2000);

setTimeout(function () {
    contagem.textContent = "GO!";
}, 3000);

setTimeout(function () {
    contagem.style.display = "none";
    botao.style.display = "flex";
}, 4000);