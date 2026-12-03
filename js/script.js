const secao = document.querySelector(".dividido");
const camadaEu = document.querySelector(".camada-eu");
secao.addEventListener("mousemove", function(evento){
    const caixa = secao.getBoundingClientRect();
    const x = evento.clientX - caixa.left;
    const porcentagem = (x / caixa.width) * 100;
    
    camadaEu.style.clipPath = "inset(0 " + (100 - porcentagem) + "% 0 0)";
}); 