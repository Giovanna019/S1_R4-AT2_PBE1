const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/usuarios', (req, res) => {
    try {

        //ler o arquivo Json
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        const usuarios = JSON.parse(data);
        res.status(200).json(usuarios);
    } catch (err) {

        // retornar a lista completa de usuário
        res.status(500).json({ erro: 'Falha ao ler o arquivo' });
    }
});

app.listen(PORT, () => console.log(`servidor rodando em http://localhost: ${PORT}`));
