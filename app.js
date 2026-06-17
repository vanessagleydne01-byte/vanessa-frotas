const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use('/css', express.static(path.join(__dirname, 'public', 'css')));
app.use('/js', express.static(path.join(__dirname, 'public', 'js')));

app.use(session({
    secret: 'vanessa-frotas-secreto',
    resave: false,
    saveUninitialized: false
}));

function verificarLogin(req, res, next) {
    if (req.session.usuario) {
        next();
    } else {
        res.redirect('/login');
    }
}

app.get('/teste', (req, res) => {
    res.send('Teste funcionando');
});

app.get('/', (req, res) => {
    res.redirect('/login');
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    if (usuario === 'admin' && senha === '123') {
        req.session.usuario = usuario;
        res.redirect('/motocicletas.html');
    } else {
        res.send('Usuário ou senha incorretos');
    }
});

app.get('/motocicletas.html', verificarLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'motocicletas.html'));
});

app.get('/sair', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

app.get('/motocicletas', verificarLogin, async (req, res) => {
    try {
        const conectar = require('./models/conexao');
        const conexao = await conectar();

        const [dados] = await conexao.execute('SELECT * FROM motocicleta');

        await conexao.end();

        res.json(dados);
    } catch (erro) {
        console.log(erro);
        res.status(500).send('Erro ao buscar motocicletas');
    }
});

app.get('/autor', (req, res) => {
    res.json({
        sistema: 'Vanessa Frotas',
        autora: 'Vanessa G. Monteiro Moura'
    });
});

app.listen(porta, () => {
    console.log('SERVIDOR NOVO RODANDO NA PORTA 3000');
});