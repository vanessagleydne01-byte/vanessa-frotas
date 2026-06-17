const motocicletaModel = require('../models/motocicletaModel');

async function listar(req, res) {
    try {
        const motos = await motocicletaModel.listarMotocicletas();
        res.json(motos);
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: 'Erro ao listar motocicletas' });
    }
}

module.exports = {
    listar
};