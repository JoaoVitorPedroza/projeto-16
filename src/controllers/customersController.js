
const customersService = require('../services/customersService');
async function listCustomersController(req, res, next) {
    try {
        const customers = await customersService.listCustomers();
        res.status(200).send(customers);
    } catch (error) {
        next(error);
    }
}


async function getCustomerByIdController(req, res, next) {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).send('ID inválido.');
        }

        const customer = await customersService.getCustomerById(id);

        res.status(200).send(customer);
    } catch (error) {
        next(error);
    }
}


async function createCustomerController(req, res, next) {
    try {
        const customer = req.body;

   
        await customersService.createCustomer(customer);

        res.sendStatus(201);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listCustomersController,
    getCustomerByIdController,
    createCustomerController,
};