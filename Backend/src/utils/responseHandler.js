import messages from  "./message.js";

const sendResponse = (res, type, statusCode, customMessage, data = {}) => {
    // Retrieve the message from the messages object
    const message = customMessage || messages.GENERAL_ERROR;

    // Build the response object
    const response = {
        success: type === 'success',
        message,
        data
    };

    // Send the response
    return res.status(statusCode).json(response);
};

// Export the sendResponse function
export default sendResponse;
