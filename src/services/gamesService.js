
const gamesRepository = require('../repositories/gamesRepository');
class ConflictError extends Error {
    constructor(message) {
        super(message);
        this.status = 409;
        this.name = 'ConflictError';
    }
}
async function createGame(game) {
    const existingGame = await gamesRepository.findByName(game.name);

    if (existingGame) {
        throw new ConflictError('Este nome de jogo já está cadastrado.');
    }
    await gamesRepository.create(game);
}
async function listGames() {
    const games = await gamesRepository.findAll();
    return games;
}

module.exports = {
    createGame,
    listGames,
};