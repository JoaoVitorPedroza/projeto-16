
module.exports = (err, req, res, next) => {
    console.error(err);


    if (err.status && err.message) {
        return res.status(err.status).send(err.message);
    }

    if (err.isJoi) {
        return res.status(400).send(err.details[0].message);
    }

    return res.status(500).send('Ocorreu um erro interno no servidor.');
};