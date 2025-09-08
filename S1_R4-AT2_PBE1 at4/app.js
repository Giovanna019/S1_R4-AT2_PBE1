const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/livros', (req, res) => {
    const { titulo, autor, ano } = req.query;

    try {

        //ler o arquivo Json
        const data = fs.readFileSync('./livros.json', 'utf-8');

        // transformar o Json em objeto js
        let livros = JSON.parse(data);

        // o filter percorre  array e devolver apenas os elementos que passarem na condição
       // ele não altera array original- gera m novo array filtrado
        if (titulo) livros = livros.filter(l => l.titulo.toLowerCase().includes(titulo.toLowerCase()));
        if (autor) livros = livros.filter(l => l.autor.toLowerCase().includes(autor.toLowerCase()));
        if (ano) livros = livros.filter(l => l.ano >= Number(ano));

        res.status(200).json(livros);
    } catch (err) {

        // retornar a lista completa de livros
        res.status(500).json({ erro: 'Falha ao ler o arquivo' });
    }
});

app.listen(PORT, () => console.log(`servidor rodando em http://localhost:${PORT}`));
