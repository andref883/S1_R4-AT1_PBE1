const express = require('express');
const app = express();
const PORT = 8081;

// rota do IMC
app.get("/imc", (req, res) => {
  const peso = parseFloat(req.query.peso);
  const altura = parseFloat(req.query.altura);

  // calculando o IMC
  const imc = peso / (altura * altura);

  let classificacao = "";

  if (imc < 18.5) { // if utilizado pois os números são diferentes 
    classificacao = "Baixo peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

// SEMPRE NA ÚLTIMA LINHA 
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
