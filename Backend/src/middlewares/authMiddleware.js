import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;
import userService from "../controllers/user/service.js";
import sendResponse from "../utils/responseHandler.js";
import commonMessage from "../utils/message.js";

// ✅ Verify JWT Token
export const authenticateToken = (req, res, next) => {
    try {
        const token = req.headers['authorization']?.split(" ")[1];
        if (!token) return res.status(401).json({ message: "Token missing" });

        const user = jwt.verify(token, JWT_SECRET);
        // console.log(user)

        if (!user) {
            return sendResponse(res, 'error', 401, commonMessage.ACCESS_DENIED);
        }

        req.user = user;
        next();
    } catch (err) {
        return sendResponse(res, 'error', 401, commonMessage.UNAUTHORIZED);
    }
};

// ✅ Role-based Authorization
export const authorizeRole = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) return sendResponse(res, 'error', 401, commonMessage.UNAUTHORIZED);

        if (!allowedRoles.includes(req.user.role)) {
            return sendResponse(res, 'error', 403, commonMessage.FORBIDDEN);
        }

        next();
    };
};

