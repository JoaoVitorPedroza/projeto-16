
const Joi = require('joi');
const rentalSchema = Joi.object({
    customerId: Joi.number().integer().min(1).required().messages({
        'number.base': 'customerId deve ser um número.',
        'number.min': 'customerId deve ser maior que 0.',
        'any.required': 'O campo customerId é obrigatório.'
    }),
    gameId: Joi.number().integer().min(1).required().messages({
        'number.base': 'gameId deve ser um número.',
        'number.min': 'gameId deve ser maior que 0.',
        'any.required': 'O campo gameId é obrigatório.'
    }),
    daysRented: Joi.number().integer().min(1).required().messages({
        'number.base': 'daysRented deve ser um número.',
        'number.min': 'daysRented deve ser maior que 0.',
        'any.required': 'O campo daysRented é obrigatório.'
    })
});

module.exports = rentalSchema;