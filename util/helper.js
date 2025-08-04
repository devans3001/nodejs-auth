

export class AppError extends Error {
  constructor(
    message,
    statusCode = 500,
    details = null,
    isOperational = true,
    logToConsole = false
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = isOperational;
    this.timestamp = new Date().toISOString();
    
    if (logToConsole) {
      console.error(`[${this.timestamp}] ${this.name}:`, {
        message,
        statusCode,
        details,
        stack: this.stack
      });
    }
    
    Error.captureStackTrace(this, this.constructor);
  }
  
  toJSON() {
    return {
      error: {
        name: this.name,
        message: this.message,
        statusCode: this.statusCode,
        details: this.details,
        timestamp: this.timestamp
      }
    };
  }
}

// Usage examples:
// throw new AppError('Database connection failed', 503);
// throw new AppError('Invalid input', 400, { invalidFields: ['email'] }, true, true);