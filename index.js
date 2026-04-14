const express = require('express'); // Importa o Express [cite: 25]
const fs = require('fs');           // Importa a biblioteca de arquivos [cite: 25]
const app = express();
const arquivo = 'jogos.db';         // Nome do nosso "banco de dados" [cite: 28]

app.use(express.json()); // Permite que a API entenda dados em JSON [cite: 84]

// CONFIGURAÇÃO INICIAL: Cria o arquivo se ele não existir [cite: 32]
fs.access(arquivo, fs.constants.F_OK, (err) => {
    if (err) {
        let jogosIniciais = [
            { id: 1, nome: "Super Mario World", ano: 1990, categoria: "Plataforma" },
            { id: 2, nome: "Age of Empires II", ano: 1999, categoria: "Estratégia" },
            { id: 3, nome: "The Elder Scrolls V: Skyrim", ano: 2011, categoria: "RPG" },
            { id: 4, nome: "The Last of Us", ano: 2013, categoria: "Aventura" },
            { id: 5, nome: "God of War", ano: 2018, categoria: "Ação" }
        ];
        fs.writeFileSync(arquivo, JSON.stringify(jogosIniciais)); // [cite: 46]
    }
});

// ROTA 1: Listar todos os jogos [cite: 48]
app.get('/jogos', (req, res) => {
    let data = fs.readFileSync(arquivo);
    let jogos = JSON.parse(data);
    res.send(jogos);
});

// ROTA 2: Criar novo jogo (POST) [cite: 76]
app.post('/jogos', (req, res) => {
    let data = fs.readFileSync(arquivo);
    let jogos = JSON.parse(data);
    let novoJogo = req.body;
    novoJogo.id = jogos.length + 1; // Gera um novo ID [cite: 79]
    jogos.push(novoJogo);
    fs.writeFileSync(arquivo, JSON.stringify(jogos)); // Salva no arquivo [cite: 82]
    res.status(201).send(novoJogo);
});

// LIGA O SERVIDOR
app.listen(3000, () => {
    console.log('API rodando em http://localhost:3000'); // [cite: 30]
});