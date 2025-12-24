import { AppError } from '@shared-types/error';

// Server-specific error classes
export class DatabaseError extends Error implements AppError {
  statusCode: number;
  code: string;

  constructor(
    message: string,
    code: string = 'DB_ERROR',
    statusCode: number = 500
  ) {
    super(message);
    this.name = 'DatabaseError';
    this.code = code;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, DatabaseError.prototype);
  }
}

export class ValidationError extends Error implements AppError {
  statusCode: number;
  code: string;

  constructor(
    message: string,
    code: string = 'VALIDATION_ERROR',
    statusCode: number = 400
  ) {
    super(message);
    this.name = 'ValidationError';
    this.code = code;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
