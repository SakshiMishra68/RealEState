import Joi from "joi";

export const createContactSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be a valid email address'
    }),
    phone: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
        'string.pattern.base': 'Phone number must be a valid 10-digit number'
    }),
    propertyInterest: Joi.string().max(255).required(),
    subject: Joi.string().max(255).required(),
    message: Joi.string().max(1000).required(),
    status: Joi.string().valid("new", "contacted", "resolved").optional().default("new"),
});
