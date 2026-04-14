let btnSoma = document.querySelector("#btnSoma")
let primeiroImput = document.querySelector("#primeiroNumero")
let segundoImput = document.querySelector("#segundoNumero")

function soma() {
    let resultado = Number(primeiroImput.value) + Number(segundoImput.value)
    
    alert(resultado)
}
btnSoma.addEventListener("click" soma)