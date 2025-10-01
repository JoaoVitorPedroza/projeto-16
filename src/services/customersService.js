
const customersRepository = require('../repositories/customersRepository');
class ConflictError extends Error {
    constructor(message) {
        super(message);
        this.status = 409;
    }
}

class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.status = 404;
    }
}
async function listCustomers() {
    return customersRepository.findAll();
}
async function getCustomerById(id) {
    const customer = await customersRepository.findById(id);

    if (!customer) {
        throw new NotFoundError('Cliente não encontrado.');
    }
    return customer;
}
async function createCustomer(customer) {
    const { cpf } = customer;
    const existingCustomer = await customersRepository.findByCpf(cpf);

    if (existingCustomer) {
        throw new ConflictError('CPF já cadastrado para outro cliente.');
    }
    await customersRepository.create(customer);
}

module.exports = {
    listCustomers,
    getCustomerById,
    createCustomer,
};