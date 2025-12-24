import { AxiosError } from 'axios';

// Database record types
export type DatabaseValue = string | number | boolean | null | Date;
export type DatabaseRecord = Record<string, DatabaseValue>;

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

export interface TableDataResponse {
  data: DatabaseRecord[];
  total: number;
  page: number;
  totalPages: number;
}

// Query result from query API
export interface QueryResult {
  rows?: DatabaseRecord[];
  fields?: Array<{
    catalog: string;
    db: string;
    table: string;
    orgTable: string;
    name: string;
    orgName: string;
    charsetNr: number;
    length: number;
    type: number;
    flags: number;
    decimals: number;
    default?: string;
  }>;
  affectedRows?: number;
  insertId?: number;
  message?: string;
}

// API Error response from server
export interface ApiErrorResponse {
  message: string;
  code?: string;
  statusCode?: number;
}

// Type alias for axios errors with our error response
export type ApiError = AxiosError<ApiErrorResponse>;
