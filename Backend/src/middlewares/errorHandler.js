import sendResponse from "../utils/responseHandler.js";
import commonMessage from "../utils/message.js";

const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = commonMessage.GENERAL_ERROR;
    let data;

    // ✅ Use Joi validation error message if available
    if (err.isJoi && err.details?.length) {
        statusCode = 400;
        message = err.details.map(detail => detail.message).join(', ');
    }

    // ✅ Use array of messages if present
    else if (Array.isArray(err.messages) && err.messages.length) {
        message = err.messages.join(', ');
    }

    // ✅ Use custom thrown error message
    else if (typeof err.message === 'string' && err.message.trim()) {
        message = err.message;
    }

    // ✅ Include stack trace only in development
    if (process.env.NODE_ENV === 'development') {
        data = { stack: err.stack };
    }

    sendResponse(res, 'error', statusCode, message, data);
};

export default errorHandler;
