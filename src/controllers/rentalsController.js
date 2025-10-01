
const rentalsService = require('../services/rentalsService');


async function listRentalsController(req, res, next) {
    try {
        const rentals = await rentalsService.listRentals();
        res.status(200).send(rentals);
    } catch (error) {
        next(error);
    }
}


async function createRentalController(req, res, next) {
    try {
        await rentalsService.createRental(req.body);
        res.sendStatus(201);
    } catch (error) {
        next(error);
    }
}


async function finalizeRentalController(req, res, next) {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) return res.status(400).send('ID inválido.');

        await rentalsService.finalizeRental(id);
        res.sendStatus(200);
    } catch (error) {
        next(error);
    }
}


async function deleteRentalController(req, res, next) {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) return res.status(400).send('ID inválido.');

        await rentalsService.deleteRental(id);
        res.sendStatus(200);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listRentalsController,
    createRentalController,
    finalizeRentalController,
    deleteRentalController,
};