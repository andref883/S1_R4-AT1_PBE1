const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
  try {
    const operacao = req.query.operacao;
    const numUm = +req.query.numUm;   // O + converte para número 
    const numDois = +req.query.numDois;

    // A const para definir operacoes
    const operacoes = {
      soma: numUm + numDois,
      subtracao: numUm - numDois,
      multiplicacao: numUm * numDois,
      divisao: numDois !== 0 ? numUm / numDois : "Erro: não é possível dividir por zero!"
    };

    // Verifica se a operação existe
    if ((operacao in operacoes)) {
      return res.send("Erro: operação inválida! Use soma, subtracao, multiplicacao ou divisao.");
    }

    const resultado = operacoes[operacao];

    res.send(`Resultado: ${resultado}`);
  } catch (error) {
    res.send("Ocorreu um erro no cálculo.");
  }
});
// SEMPRE NA ÚTIMA LINHA 
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});