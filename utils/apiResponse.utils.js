class ApiResponse {
    constructor(statusCode, message = "Succues" ,data = []) {
        this.success = true;
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
    }
}

export default ApiResponse;