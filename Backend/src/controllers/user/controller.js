import userService from "./service.js";
import { createUserSchema, updateUserSchema, updatePasswordSchema, loginSchema } from "./validation.js";
import bcrypt from "bcrypt";
const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";
import sendResponse from "../../utils/responseHandler.js";
import commonMessage from "../../utils/message.js";

const createUser = async (req, res, next) => {
    try {
        const { error } = createUserSchema.validate(req.body);
        if (error) return sendResponse(res, 'fail', 400, error.details[0].message);

        //check for email id already exists
        const existingUser = await userService.getUserByEmail(req.body.email);
        if (existingUser) return sendResponse(res, 'fail', 400, commonMessage.ALREADY_EXISTS);

        // Hash password
        const hashedPassword = await bcrypt.hash(req.body.password, SALT_ROUNDS);

        const user = await userService.createUser({
            ...req.body,
            password: hashedPassword,
        });
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.type },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const userData = {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.type,
            },
        };

        return sendResponse(res, 'success', 201, commonMessage.CREATION, userData);
    } catch (err) {
        next(err);
    }
};

const getUsers = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = "" } = req.query;
        const result = await userService.getUsers(page, limit, search);

        return sendResponse(res, 'success', 200, commonMessage.FETCH, result);

    } catch (err) {
        next(err);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user) return sendResponse(res, 'fail', 404, commonMessage.NOT_FOUND);

        return sendResponse(res, 'success', 200, commonMessage.FETCH, user);

    } catch (err) {
        next(err);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const { error } = updateUserSchema.validate(req.body);
        if (error) return sendResponse(res, 'fail', 400, error.details[0].message);

        // Remove 'id' from req.body if present
        const { id, ...updateData } = req.body;

        // Normalize empty strings → null
        ['phone', 'location', 'bio', 'dob', 'occupation', 'avatar'].forEach(field => {
            if (updateData[field] === '') {
                updateData[field] = null;
            }
        });

        if (updateData.dob) {
            updateData.dob = new Date(updateData.dob);
        }

        const updatedUserData = await userService.updateUser(id, updateData);

        const userData = {
            user: {
                id: updatedUserData.id,
                name: updatedUserData.name,
                email: updatedUserData.email,
                role: updatedUserData.type,
                phone: updatedUserData.phone,
                location: updatedUserData.location,
                avatar: updatedUserData.avatar,
                dob: updatedUserData.dob,
                occupation: updatedUserData.occupation,
            },
        };

        return sendResponse(res, 'success', 200, commonMessage.UPDATE, userData);

    } catch (err) {
        next(err);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user) return sendResponse(res, 'fail', 404, commonMessage.NOT_FOUND);
        await userService.deleteUser(req.params.id);

        return sendResponse(res, 'success', 200, commonMessage.DELETE);

    } catch (err) {
        next(err);
    }
};


const login = async (req, res, next) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) return sendResponse(res, 'fail', 401, error.details[0].message);

        const { email, password } = req.body;

        // Check if user exists
        const user = await userService.getUserByEmail(email);
        if (!user) {
            return sendResponse(res, 'fail', 401, commonMessage.INVALID_CREDENTIALS);
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return sendResponse(res, 'fail', 401, commonMessage.INVALID_CREDENTIALS);
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.type },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        const data = {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.type,
            },
        };

        return sendResponse(res, 'success', 200, commonMessage.LOGIN_SUCCESS, data);
    } catch (err) {
        next(err);
    }
};


export default { createUser, getUsers, getUserById, updateUser, deleteUser, login };
