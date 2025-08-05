
var viagens = [];

function adicionaViagem() {
  var nomeViagem = document.getElementById("nomeViagem").value;
  var valorViagem = parseFloat(document.getElementById("valorViagem").value);

  if (!nomeViagem || isNaN(valorViagem) || valorViagem <= 0) {
      alert("Por favor, insira um nome e um preço válido para a viagem.");
      return;
  }

  viagens.push({ nome: nomeViagem, preco: valorViagem });
  atualizaCupom();

  document.getElementById("nomeViagem").value = "";
  document.getElementById("valorViagem").value = "";
}

function atualizaCupom() {
  var listaViagens = document.getElementById("cupomFiscal");
  var totalElement = document.getElementById("total");
  listaViagens.innerHTML = "";

  let total = 0;
  viagens.forEach((viagem, index) => {
      var item = document.createElement("li");
      item.textContent = `${viagem.nome} - R$ ${viagem.preco.toFixed(2)}`;
      item.style.color = "white";
      listaViagens.appendChild(item);
      total += viagem.preco;
  });

  totalElement.textContent = `Total: R$ ${total.toFixed(2)}`;
}


function finalizaCompra() {
  var local = document.getElementById("nomeViagem").value;
  var valor = document.getElementById("valorViagem").value;
  var debito = document.getElementById("debito").checked;
  var credito = document.getElementById("credito").checked;
  
  var resultadoFinal = document.getElementById("resultadoFinal");
    resultadoFinal.style.display = "block";

    let total = viagens.reduce((sum, viagem) => sum + viagem.preco, 0);
    let mensagem = "";


  if (credito == true) {
    var parcelas = Number(prompt("Insira a quantidade de parcelas :"));
    if (parcelas > 10) {
      mensagem = "Prezado " + local + " infelizmente essa opção de parcelamento não é possível ";
    } else if (parcelas == 1) {
      mensagem = `Forma de pagamento: Crédito à vista<br>Total em: R$ ${total.toFixed(2)}`;
    } else if (1 < parcelas && parcelas <= 10) {
      var valorParcela = total  / parcelas;
      mensagem = `Forma de Pagamento: Cartão de Crédito<br>Parcelas de ${parcelas}x de R$ ${valorParcela.toFixed(2)} (sem juros).<br>Total a pagar: R$ ${total.toFixed(2)}`;
    }
  }
  if (debito == true) {

   var valorComDesconto = total * 0.05;
    total -= valorComDesconto;
    mensagem = `Forma de Pagamento: Dinheiro/PIX<br>Desconto de 5% aplicado: R$ ${valorComDesconto.toFixed(2)}<br>Total a pagar: R$ ${total.toFixed(2)}`;
  }

  resultadoFinal.innerHTML = `<h2 styles = "color: white;">Cupom Fiscal</h2><p style = "color: white;">${mensagem}</p>`;

}





