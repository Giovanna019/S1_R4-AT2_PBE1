const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/eventos', (req, res) => {
    const { data } = req.query;

    try {

        //ler o arquivo Json
        const jsonData = fs.readFileSync('./eventos.json', 'utf-8');

        // transformar o Json em objeto js
        let eventos = JSON.parse(jsonData);

        if (data) {
            // o filter percorre  array e devolver apenas os elementos que passarem na condição
            // ele não altera array original- gera m novo array filtrado

            eventos = eventos.filter(e => e.data === data);
        }

        res.status(200).json(eventos);
    } catch (err) {

        // retornar a lista completa de eventos
        res.status(500).json({ erro: 'Falha ao ler o arquivo' });
    }
});

app.listen(PORT, () => console.log(`servidor rodando em http://localhost: ${PORT}`));
