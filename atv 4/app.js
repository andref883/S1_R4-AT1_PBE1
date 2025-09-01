const express = require('express');
const app = express();
const PORT = 8081;

// Rota para verificar se o ano é bissexto
app.get("/ano/:ano", (req, res) => {
  const ano = parseInt(req.params.ano); // Pega o ano da URL

  // Regra para ano bissexto
  if ((ano % 400 === 0) || (ano % 4 === 0 && ano % 100 !== 0)) {
    res.send("O ano " + ano + " é bissexto");
  } else {
    res.send("O ano " + ano + " Não é bissexto");
  }
});

// SEMPRE NA ÚLTIMA LINHA
app.listen(PORT, () => {
  console.log("Servidor rodando em http://localhost:" + PORT);
});
