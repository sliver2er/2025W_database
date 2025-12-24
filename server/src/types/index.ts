// Database record types
export type DatabaseValue = string | number | boolean | null | Date;
export type DatabaseRecord = Record<string, DatabaseValue>;
export type WhereClause = Record<string, DatabaseValue>;

// Error types
export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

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

// Table types
export interface TableInfo {
  tableName: string;
  rowCount: number;
}

export interface ColumnInfo {
  Field: string;
  Type: string;
  Null: string;
  Key: string;
  Default: string | null;
  Extra: string;
}
