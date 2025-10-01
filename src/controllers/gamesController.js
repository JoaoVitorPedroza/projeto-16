
const gamesService = require('../services/gamesService');


async function createGameController(req, res, next) {
    try {
        const game = req.body;


        await gamesService.createGame(game);


        res.sendStatus(201);
    } catch (error) {

        next(error);
    }
}


async function listGamesController(req, res, next) {
    try {

        const games = await gamesService.listGames();

        res.status(200).send(games);
    } catch (error) {
        
        next(error);
    }
}

module.exports = {
    createGameController,
    listGamesController,
};