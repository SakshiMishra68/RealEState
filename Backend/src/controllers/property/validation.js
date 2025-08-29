import Joi from "joi";

export const createPropertySchema = Joi.object({
    userId: Joi.number().required().messages({
        "any.required": "User ID is required",
        "number.base": "User ID must be a number"
    }),
    title: Joi.string().min(3).max(200).required().messages({
        "any.required": "Title is required",
        "string.base": "Title must be a string",
        "string.min": "Title must be at least 3 characters",
        "string.max": "Title cannot exceed 200 characters"
    }),
    type: Joi.string().valid("apartment", "house", "villa", "commercial").default("apartment").messages({
        "any.only": "Type must be one of: apartment, house, villa, commercial"
    }),
    status: Joi.string().valid("rent", "sale").default("rent").messages({
        "any.only": "Status must be either rent or sale"
    }),
    price: Joi.number().positive().required().messages({
        "any.required": "Price is required",
        "number.base": "Price must be a number",
        "number.positive": "Price must be greater than 0"
    }),
    location: Joi.string().max(255).required().messages({
        "any.required": "Location is required",
        "string.max": "Location cannot exceed 255 characters"
    }),
    bedrooms: Joi.number().integer().min(0).required().messages({
        "any.required": "Number of bedrooms is required",
        "number.base": "Bedrooms must be a number",
        "number.min": "Bedrooms cannot be negative"
    }),
    bathrooms: Joi.number().integer().min(0).required().messages({
        "any.required": "Number of bathrooms is required",
        "number.base": "Bathrooms must be a number",
        "number.min": "Bathrooms cannot be negative"
    }),
    area: Joi.number().positive().required().messages({
        "any.required": "Area is required",
        "number.base": "Area must be a number",
        "number.positive": "Area must be greater than 0"
    }),
    description: Joi.string().max(2000).required().messages({
        "any.required": "Description is required",
        "string.max": "Description cannot exceed 2000 characters"
    }),
    agent: Joi.string().max(100).required().messages({
        "any.required": "Agent name is required",
        "string.max": "Agent name cannot exceed 100 characters"
    }),
    agentNumber: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
        'string.pattern.base': 'Agent number must be a valid 10-digit number'
    }),
});

export const updatePropertySchema = Joi.object({
    id: Joi.number().required().messages({
        "any.required": "Property ID is required",
        "number.base": "Property ID must be a number"
    }),
    title: Joi.string().min(3).max(200).optional().messages({
        "string.min": "Title must be at least 3 characters",
        "string.max": "Title cannot exceed 200 characters"
    }),
    type: Joi.string().valid("apartment", "house", "villa", "commercial").optional().messages({
        "any.only": "Type must be one of: apartment, house, villa, commercial"
    }),
    status: Joi.string().valid("rent", "sale").optional().messages({
        "any.only": "Status must be either rent or sale"
    }),
    price: Joi.number().positive().optional().messages({
        "number.base": "Price must be a number",
        "number.positive": "Price must be greater than 0"
    }),
    location: Joi.string().max(255).optional().messages({
        "string.max": "Location cannot exceed 255 characters"
    }),
    bedrooms: Joi.number().integer().min(0).optional().messages({
        "number.base": "Bedrooms must be a number",
        "number.min": "Bedrooms cannot be negative"
    }),
    bathrooms: Joi.number().integer().min(0).optional().messages({
        "number.base": "Bathrooms must be a number",
        "number.min": "Bathrooms cannot be negative"
    }),
    area: Joi.number().positive().optional().messages({
        "number.base": "Area must be a number",
        "number.positive": "Area must be greater than 0"
    }),
    description: Joi.string().max(2000).optional().messages({
        "string.max": "Description cannot exceed 2000 characters"
    }),
    agent: Joi.string().max(100).optional().messages({
        "string.max": "Agent name cannot exceed 100 characters"
    }),
});
