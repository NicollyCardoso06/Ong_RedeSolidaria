document.addEventListener("DOMContentLoaded", () => {
  console.log("Rede Solidária pronta!");
});

// Função para aplicar máscaras
function aplicarMascara(event, mascara) {
  let valor = event.target.value.replace(/\D/g, "");
  let resultado = "";
  let posicao = 0;
  for (let i = 0; i < mascara.length; i++) {
    if (mascara[i] === "_") {
      if (valor[posicao]) {
        resultado += valor[posicao++];
      } else break;
    } else {
      resultado += mascara[i];
    }
  }
  event.target.value = resultado;
}
