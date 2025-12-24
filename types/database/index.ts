// Database record types
export type DatabaseValue = string | number | boolean | null | Date;
export type DatabaseRecord = Record<string, DatabaseValue>;
export type WhereClause = Record<string, DatabaseValue>;
