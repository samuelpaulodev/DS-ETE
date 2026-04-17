
//api-cadastro.jsx
const exptress = require('express');
const app = exptress();
const cadastro = [];

app.use(require("cors")());
app.use(exptress.json());

app.get('/', (req, res, next) => {
    res.json(cadastro);
})

app.post('/cadastro', (req, res, next) => {
    console.log("Cadastro recebido!")
    //salva no banco de  dados
    cadastro.push({
        nome: req.body.txtNome,
        idade: parseInt(req.body.txtIdade),
        uf: req.body.cmbUF
    });
    res.json({ message: "Tudo ok por aqui!", dados: cadastro });
})

app.listen(3001, () => console.log("Servidor escultando na porta 3001..."));







