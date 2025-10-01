
const express = require('express');
const {
    listCustomersController,
    getCustomerByIdController,
    createCustomerController
} = require('../controllers/customersController');
const validateSchema = require('../middlewares/validateSchemaMiddleware');
const customerSchema = require('../schemas/customerSchema');

const customersRouter = express.Router();


customersRouter.get('/customers',
    listCustomersController
);
customersRouter.get('/customers/:id',
    getCustomerByIdController
);

customersRouter.post('/customers',
    validateSchema(customerSchema),
    createCustomerController
);

module.exports = customersRouter;