
const Joi = require('joi');
const customerSchema = Joi.object({
    name: Joi.string().trim().required().messages({
        'string.empty': 'O campo nome não pode ser vazio.',
        'any.required': 'O campo nome é obrigatório.'
    }),
    phone: Joi.string().pattern(/^[0-9]{10,11}$/).required().messages({
        'string.pattern.base': 'O telefone deve conter 10 ou 11 dígitos numéricos.',
        'any.required': 'O campo telefone é obrigatório.'
    }),
    cpf: Joi.string().length(11).pattern(/^[0-9]+$/).required().messages({
        'string.length': 'O CPF deve ter exatamente 11 caracteres.',
        'string.pattern.base': 'O CPF deve conter apenas números.',
        'any.required': 'O campo CPF é obrigatório.'
    })
});

module.exports = customerSchema;