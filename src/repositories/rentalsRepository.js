
const connection = require('../database/db');

async function findAll() {
    const query = `
        SELECT 
            r.*, 
            c.id AS "customer.id", c.name AS "customer.name",
            g.id AS "game.id", g.name AS "game.name"
        FROM rentals r
        JOIN customers c ON r."customerId" = c.id
        JOIN games g ON r."gameId" = g.id;
    `;
    const result = await connection.query(query);
    return result.rows;
}
async function getGameDetails(gameId) {
    const result = await connection.query(
        'SELECT "stockTotal", "pricePerDay" FROM games WHERE id = $1;',
        [gameId]
    );
    return result.rows[0];
}
async function countOpenRentals(gameId) {
    const result = await connection.query(
        'SELECT COUNT(*) FROM rentals WHERE "gameId" = $1 AND "returnDate" IS NULL;',
        [gameId]
    );

    return parseInt(result.rows[0].count);
}
async function create(rental) {
    const { customerId, gameId, rentDate, daysRented, originalPrice } = rental;
    await connection.query(
        `INSERT INTO rentals ("customerId", "gameId", "rentDate", "daysRented", "originalPrice", "returnDate", "delayFee") 
         VALUES ($1, $2, $3, $4, $5, NULL, NULL);`,
        [customerId, gameId, rentDate, daysRented, originalPrice]
    );
}
async function findById(rentalId) {
    const result = await connection.query(
        'SELECT * FROM rentals WHERE id = $1;',
        [rentalId]
    );
    return result.rows[0];
}
async function finalizeRental(rentalId, returnDate, delayFee) {
    await connection.query(
        `UPDATE rentals SET "returnDate" = $1, "delayFee" = $2 WHERE id = $3;`,
        [returnDate, delayFee, rentalId]
    );
}
async function deleteRental(rentalId) {
    await connection.query(
        'DELETE FROM rentals WHERE id = $1;',
        [rentalId]
    );
}
module.exports = {
    findAll,
    getGameDetails,
    countOpenRentals,
    create,
    findById,
    finalizeRental,
    deleteRental,
};