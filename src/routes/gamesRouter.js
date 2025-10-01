
const express = require('express');
const { createGameController, listGamesController } = require('../controllers/gamesController');
const validateSchema = require('../middlewares/validateSchemaMiddleware');
const gameSchema = require('../schemas/gameSchema');

const gamesRouter = express.Router();
gamesRouter.post('/games',
    validateSchema(gameSchema),
    createGameController
);
gamesRouter.get('/games',
    listGamesController
);

module.exports = gamesRouter;