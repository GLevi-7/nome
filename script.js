const p = document.getElementById("nome")

const nome = ["L","e","v","i"]

var posicao = 0


document.getElementById("btn").addEventListener("click", function(){

    if (posicao < nome.length) {
        p.innerText += nome[posicao]
    } else {
        p.innerText = "O seu nome tem" + p.innerText.length + "letras"
    }
    posicao++
})