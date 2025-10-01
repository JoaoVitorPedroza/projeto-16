
const Joi = require('joi');
const gameSchema = Joi.object({
    name: Joi.string().trim().required().messages({
        'string.base': 'O campo nome deve ser uma string.',
        'string.empty': 'O campo nome não pode ser vazio.',
        'any.required': 'O campo nome é obrigatório.'
    }),
    image: Joi.string().uri().required().messages({
        'string.base': 'O campo imagem deve ser uma string.',
        'string.empty': 'O campo imagem não pode ser vazio.',
        'string.uri': 'O campo imagem deve ser um URI válido.',
        'any.required': 'O campo imagem é obrigatório.'
    }),
    stockTotal: Joi.number().integer().min(1).required().messages({
        'number.base': 'O estoque total deve ser um número.',
        'number.integer': 'O estoque total deve ser um número inteiro.',
        'number.min': 'O estoque total deve ser maior que 0.',
        'any.required': 'O estoque total é obrigatório.'
    }),
    pricePerDay: Joi.number().integer().min(1).required().messages({
        'number.base': 'O preço por dia deve ser um número.',
        'number.integer': 'O preço por dia deve ser um número inteiro.',
        'number.min': 'O preço por dia deve ser maior que 0.',
        'any.required': 'O preço por dia é obrigatório.'
    })
});

module.exports = gameSchema;