const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/usuarios', (req, res) => {
    const { nome } = req.query;

    try {

        //ler o arquivo Json
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        let usuarios = JSON.parse(data);

        if (nome) {
            // o filter percorre  array e devolver apenas os elementos que passarem na condição
            // ele não altera array original- gera m novo array filtrado

            usuarios = usuarios.filter(u => 
                u.nome.toLowerCase().includes(nome.toLowerCase())
            );
        }

// retorno
        res.status(200).json(usuarios);
    } catch (err) {
        res.status(500).json({ erro: 'Falha ao ler o arquivo' });
    }
});

app.listen(PORT, () => console.log(` servidor rodando em http://localhost:${PORT}`));
