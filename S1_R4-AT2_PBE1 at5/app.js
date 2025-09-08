const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/produtos/:pagina', (req, res) => {
    const pagina = Number(req.params.pagina);

    try {
        // ler o arquivo Json
        const data = fs.readFileSync('./produtos.json', 'utf-8');
        const produtos = JSON.parse(data);

        const itensPorPagina = 10;

        // calcula o intervalo (início e fim)
        const inicio = (pagina - 1) * itensPorPagina;
        const fim = inicio + itensPorPagina;

        // pega os itens direto com slice
        const resultado = produtos.slice(inicio, fim);

        if (resultado.length === 0) {
            return res.status(404).json({ erro: 'Página não encontrada' });
        }

        res.status(200).json(resultado);

    } catch (err) {
        res.status(500).json({ erro: 'Falha ao ler o arquivo' });
    }
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
