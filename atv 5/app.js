const express = require('express');
const app = express();
const PORT = 8081;

// Rota de saudação
app.get("/saudacao/:nome", (req, res) => {
  const nome = req.params.nome; // Pega o nome da URL
  const hora = parseInt(req.query.hora); // Pega a hora da query 

  let mensagem; // Uso da let pois os números iram mudar 

  if (isNaN(hora) || hora < 0 || hora > 23) { // O if está sendo usado para verificar a condição 
    mensagem = "Informe uma hora válida entre 0 e 23!";
  } else if (hora >= 0 && hora < 12) {
    mensagem = "Bom dia, " + nome + "!";
  } else if (hora >= 12 && hora < 18) {
    mensagem = "Boa tarde, " + nome + "!";
  } else {
    mensagem = "Boa noite, " + nome + "!";
  }

  res.send(mensagem);
});

// SEMPRE NA ÚLTIMA LINHA
app.listen(PORT, () => {
  console.log("Servidor rodando em http://localhost:" + PORT);
});
