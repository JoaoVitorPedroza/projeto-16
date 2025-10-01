
require('dotenv').config();
const express = require('express');
const cors = require('cors');


const errorHandler = require('./src/middlewares/errorHandler');
const gamesRouter = require('./src/routes/gamesRouter');
const customersRouter = require('./src/routes/customersRouter');
const rentalsRouter = require('./src/routes/rentalsRouter');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use(gamesRouter);
app.use(customersRouter);
app.use(rentalsRouter);
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});