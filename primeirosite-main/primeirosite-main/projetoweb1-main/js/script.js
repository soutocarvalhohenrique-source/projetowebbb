const aumentar = document.querySelector("texto-maior")
const diminuir = document.querySelector("texto-menor")

const fontes = document.querySelectorAll("*")

function aumentarFonte() {
    fontes.forEach((e)=>{
        let tamanhoFonte = Number(window.getComputedStyle(e).fontSize.slice(0, -2))
        
        tamanhoFonte++
        
        e.style.fontSize = tamanhoFonte + "px"
    })
}

function diminuirFonte() {
    fontes.forEach((e)=>{
        let tamanhoFonte = Number(window.getComputedStyle(e).fontSize.slice(0, -2))

        tamanhoFonte--
        
        e.style.fontSize = tamanhoFonte + "px"
    })
}