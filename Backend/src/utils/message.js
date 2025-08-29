const commonMessage = Object.freeze({
    // Success Messages
    USER_CREATED: "User registered successfully.",
    USER_EXISTS: "Email already exists.",
    LOGIN_SUCCESS: "Login successful.",
    OPERATION_SUCCESS: "Operation completed successfully.",

    CREATION: "Record created successfully",
    UPDATE: "Record updated successfully",
    FETCH: "Record fetch successfully",
    DELETE: "Record deleted successfully",

    // Error Messages
    INVALID_CREDENTIALS: "Invalid email or password.",
    ACCESS_DENIED: "Access denied.",
    PERMISSION_ERROR: "Insufficient permissions",
    NOT_FOUND: "Record not found.",
    GENERAL_ERROR: "An error occurred. Please try again later.",
    VALIDATION_ERROR: "Validation failed. Please check your input.",

    // Other Messages
    UNAUTHORIZED: "Unauthorized access.",
    FORBIDDEN: "You do not have permission to access this.",
    INVALID_TOKEN : "Invalid or expired token.",
    ALREADY_EXISTS: "Email already exists."
});

export default commonMessage