const conectar = require('./conexao');

async function listarMotocicletas() {
    const conexao = await conectar();

    const [dados] = await conexao.execute(
        'SELECT * FROM motocicleta'
    );

    await conexao.end();

    return dados;
}

module.exports = {
    listarMotocicletas
};