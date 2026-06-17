const mysql = require('mysql2/promise');

async function conectar() {
    return await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'Vanessinha1.',
        database: 'frota_db'
    });
}

module.exports = conectar;