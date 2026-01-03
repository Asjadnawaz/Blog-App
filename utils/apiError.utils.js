class ApiError extends Error {
    constructor(statusCode = "500", message = "Something Went Wrong", errors = []) {
        super(message, errors);
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
        this.success = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

export default ApiError;