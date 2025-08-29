import Joi from "joi";

export const createUserSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    type: Joi.string().valid("user", "admin").optional().default("user"),
});

export const updateUserSchema = Joi.object({
    id: Joi.number().required(),
    name: Joi.string().min(3).max(100).optional(),
    email: Joi.string().email().optional(),
    phone: Joi.string().pattern(/^[0-9]{10}$/).optional().allow(null, ''),
    location: Joi.string().max(255).optional().allow(null, ''),
    avatar: Joi.string().uri().optional().allow(null, ''),
    dob: Joi.date().less('now').optional().allow(null, ''),
    occupation: Joi.string().max(100).optional().allow(null, ''),
    bio: Joi.string().max(500).optional().allow(null, ''),
});

export const updatePasswordSchema = Joi.object({
    currentPassword: Joi.string().min(6).required(),
    newPassword: Joi.string().min(6).required()
});

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});
