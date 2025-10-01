
const rentalsRepository = require('../repositories/rentalsRepository');
const customersRepository = require('../repositories/customersRepository');
const gamesRepository = require('../repositories/gamesRepository');
class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.status = 404;
    }
}

class UnprocessableEntityError extends Error {
    constructor(message) {
        super(message);
        this.status = 422;
    }
}

class BadRequestError extends Error {
    constructor(message) {
        super(message);
        this.status = 400;
    }
}
function organizeRentalData(rentals) {
    return rentals.map(r => ({
        id: r.id,
        customerId: r.customerId,
        gameId: r.gameId,
        rentDate: r.rentDate,
        daysRented: r.daysRented,
        returnDate: r.returnDate,
        originalPrice: r.originalPrice,
        delayFee: r.delayFee,
        customer: {
            id: r['customer.id'],
            name: r['customer.name']
        },
        game: {
            id: r['game.id'],
            name: r['game.name']
        }
    }));
}

function calculateDelayFee(rentDate, daysRented, pricePerDay, returnDate) {
    const rentTime = new Date(rentDate).getTime();
    const returnTime = new Date(returnDate).getTime();
    const plannedReturnTime = rentTime + daysRented * 24 * 60 * 60 * 1000;
    const diffTime = returnTime - plannedReturnTime;

    if (diffTime <= 0) {
        return 0;
    }
    const delayDays = Math.ceil(diffTime / (24 * 60 * 60 * 1000));
    return delayDays * pricePerDay;
}
async function listRentals() {
    const rawRentals = await rentalsRepository.findAll();
    return organizeRentalData(rawRentals);
}
async function createRental({ customerId, gameId, daysRented }) {
    const customer = await customersRepository.findById(customerId);
    if (!customer) throw new NotFoundError('Cliente não encontrado.');

    const game = await gamesRepository.findById(gameId);
    if (!game) throw new NotFoundError('Jogo não encontrado.');
    const openRentalsCount = await rentalsRepository.countOpenRentals(gameId);
    if (openRentalsCount >= game.stockTotal) {
        throw new UnprocessableEntityError('Estoque indisponível para este jogo.');
    }
    const rentDate = new Date().toISOString().split('T')[0];
    const originalPrice = daysRented * game.pricePerDay;
    const newRental = {
        customerId,
        gameId,
        rentDate,
        daysRented,
        originalPrice,
    };

    await rentalsRepository.create(newRental);
}
async function finalizeRental(rentalId) {
    const rental = await rentalsRepository.findById(rentalId);
    if (!rental) throw new NotFoundError('Aluguel não encontrado.');
    if (rental.returnDate) {
        throw new UnprocessableEntityError('Este aluguel já está finalizado.');
    }
    const game = await gamesRepository.findById(rental.gameId);
    const pricePerDay = game.pricePerDay;
    const returnDate = new Date().toISOString().split('T')[0];
    const delayFee = calculateDelayFee(rental.rentDate, rental.daysRented, pricePerDay, returnDate);
    await rentalsRepository.finalizeRental(rentalId, returnDate, delayFee);
}
async function deleteRental(rentalId) {
    const rental = await rentalsRepository.findById(rentalId);
    if (!rental) throw new NotFoundError('Aluguel não encontrado.');
    if (!rental.returnDate) {
        throw new BadRequestError('Não é possível deletar um aluguel que ainda não foi devolvido.');
    }
    await rentalsRepository.deleteRental(rentalId);
}
module.exports = {
    listRentals,
    createRental,
    finalizeRental,
    deleteRental,
};