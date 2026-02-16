// Importa a biblioteca "express"
// O express ajuda a criar servidor web de forma fácil
const express = require('express');

// Cria uma aplicação usando o express
// Aqui estamos basicamente criando o nosso servidor
const app = express();


// Diz ao servidor para aceitar dados em formato JSON
// Isso é necessário para funcionar o POST
app.use(express.json());


// Criamos uma lista (array) com algumas frases iniciais
// Essa lista fica salva na memória enquanto o servidor está rodando
let frases = [
  "Nunca desista dos seus sonhos.",
  "O sucesso é a soma de pequenos esforços diários.",
  "Você é mais forte do que imagina."
];


// ===============================
// ROTA GET - PEGAR FRASE ALEATÓRIA
// ===============================

// app.get cria uma rota do tipo GET
// GET é usado quando queremos BUSCAR informações
// '/frase' é o endereço que o usuário vai acessar
app.get('/frase', (req, res) => {

  // Aqui estamos gerando um número aleatório
  // Math.random() gera número entre 0 e 1
  // Multiplicamos pelo tamanho do array
  // Math.floor arredonda para baixo
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];

  // res.json envia uma resposta em formato JSON
  // Estamos enviando a frase sorteada
  res.json({ frase: fraseAleatoria });
});


// ===============================
// ROTA POST - ADICIONAR NOVA FRASE
// ===============================

// app.post cria uma rota do tipo POST
// POST é usado quando queremos ENVIAR dados para o servidor
app.post('/frase', (req, res) => {

  // req.body pega os dados enviados pelo usuário
  // Aqui esperamos que venha algo como:
  // { "frase": "Nova frase aqui" }
  const novaFrase = req.body.frase;

  // Se a pessoa não enviar nenhuma frase
  if (!novaFrase) {

    // Retorna erro 400 (requisição inválida)
    return res.status(400).json({ erro: "Envie uma frase!" });
  }

  // Adiciona a nova frase no array
  frases.push(novaFrase);

  // Retorna mensagem de sucesso
  res.json({ mensagem: "Frase adicionada com sucesso!" });
});


// ===============================
// INICIAR O SERVIDOR
// ===============================

// app.listen inicia o servidor
// 3000 é a porta (como se fosse o número do apartamento)
// Quando alguém acessar localhost:3000, vai entrar no nosso servidor
app.listen(3000, () => {

  // Isso aparece no terminal quando o servidor inicia
  console.log("Servidor rodando em http://localhost:3000 🚀");
});
