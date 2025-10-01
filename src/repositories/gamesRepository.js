
const connection = require('../database/db');

async function findByName(name) {
    const result = await connection.query(
        'SELECT * FROM games WHERE name = $1;',
        [name]
    );

    return result.rows[0];
}

async function create(game) {
    const { name, image, stockTotal, pricePerDay } = game;
    await connection.query(
        'INSERT INTO games (name, image, "stockTotal", "pricePerDay") VALUES ($1, $2, $3, $4);',
        [name, image, stockTotal, pricePerDay]
    );
}
async function findById(gameId) {
    const result = await connection.query(
        'SELECT * FROM games WHERE id = $1;',
        [gameId]
    );
    return result.rows[0];
}

async function findAll() {
    const result = await connection.query('SELECT * FROM games;');
    return result.rows;
}

module.exports = {
    findByName,
    create,
    findAll,
    findById,
};