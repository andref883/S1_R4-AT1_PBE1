const express = require('express');
const app = express();
const PORT = 8081;

app.get("/soma/:numUm/:numDois", (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);
    const resultado = numUm + numDois;
    res.send(`Resultado da soma: ${resultado}`);
});

// Rota de subtração
app.get("/subtracao/:numUm/:numDois", (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);
    const resultado = numUm - numDois;
    res.send(`Resultado da subtração: ${resultado}`);
});

// Rota de multiplicação
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);
    const resultado = numUm * numDois;
    res.send(`Resultado da multiplicação: ${resultado}`);
});

// Rota de divisão (com tratamento de erro)
app.get("/divisao/:numUm/:numDois", (req, res) => {
    const numUm = Number(req.params.numUm);
    const numDois = Number(req.params.numDois);

    if (numDois === 0) {
        return res.send("Erro: não é possível dividir por zero!");
    }

    const resultado = numUm / numDois;
    res.send(`Resultado da divisão: ${resultado}`);
});

// try {
//     const { numUm, numDois } = req.res;

//     if (numUm == undefined || numDois == undefined) {
//         return res.status(400).send("Os parâmetros numUm e numDois são obrigatórios!!");
//     }

//     res.status(200).send(`Seu primeiro número é ${numUm}, o segundo número é ${numDois}`);
// } catch (error) {

//     console.error(`:${error}`);
//     res.status(500).send("Erro ao processar a calcular!");

// }

// SEMPRE A ÚLTIMA LINHA DO CÓDIGO
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});