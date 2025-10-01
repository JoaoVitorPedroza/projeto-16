
const connection = require('../database/db');

async function findAll() {
    const result = await connection.query('SELECT * FROM customers;');
    return result.rows;
}

async function findById(id) {
    const result = await connection.query(
        'SELECT * FROM customers WHERE id = $1;',
        [id]
    );
    return result.rows[0];
}

async function findByCpf(cpf) {
    const result = await connection.query(
        'SELECT * FROM customers WHERE cpf = $1;',
        [cpf]
    );
    return result.rows[0];
}


async function create(customer) {
    const { name, phone, cpf } = customer;
    await connection.query(
        'INSERT INTO customers (name, phone, cpf) VALUES ($1, $2, $3);',
        [name, phone, cpf]
    );
}

module.exports = {
    findAll,
    findById,
    findByCpf,
    create,
};