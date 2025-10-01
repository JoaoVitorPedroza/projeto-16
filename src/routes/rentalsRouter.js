
const express = require('express');
const {
    listRentalsController,
    createRentalController,
    finalizeRentalController,
    deleteRentalController,
} = require('../controllers/rentalsController');
const validateSchema = require('../middlewares/validateSchemaMiddleware');
const rentalSchema = require('../schemas/rentalSchema');
const rentalsController = require('../controllers/rentalsController');
const rentalsRouter = express.Router();
rentalsRouter.get('/rentals',
    listRentalsController
);


rentalsRouter.post('/rentals',
    validateSchema(rentalSchema),
    createRentalController
);
rentalsRouter.post('/rentals/:id/return',
    finalizeRentalController
);
rentalsRouter.delete('/rentals/:id',
    deleteRentalController
);

rentalsRouter.post('/rentals/:id/return',
    finalizeRentalController
);

module.exports = rentalsRouter;