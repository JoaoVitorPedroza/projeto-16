
const validateSchema = (schema) => (req, res, next) => {

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {

        return next(error);
    }

    next();
};

module.exports = validateSchema;