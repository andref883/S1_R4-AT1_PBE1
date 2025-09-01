const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {
  const tipo = req.params.tipo;  // Operação vem da URL
  const numUm = Number(req.query.numUm);   // Números vêm da query
  const numDois = Number(req.query.numDois);

  if (isNaN(numUm) || isNaN(numDois)) {
    return res.send("Erro: informe números válidos.");
  }

  let resultado; //Usando o let pois a variavel muda o valor dela 

  if (tipo === "soma") {
    resultado = numUm + numDois;
  } else if (tipo === "subtracao") {
    resultado = numUm - numDois;
  } else if (tipo === "multiplicacao") {
    resultado = numUm * numDois;
  } else if (tipo === "divisao") {
    if (numDois === 0) {
      return res.send("Erro: não pode dividir por zero!");
    }
    resultado = numUm / numDois;
  } else {
    return res.send("Erro: operação inválida."); // Caso de algum erro eu uso o return para sair do código e parar o erro
  }

  res.send("Resultado: " + resultado);
});
// SEMPRE NA ÚLTIMA LINHA 
app.listen(PORT, () => {
  console.log("Servidor rodando em http://localhost:" + PORT);
});
