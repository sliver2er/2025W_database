import { DatabaseRecord } from '../database';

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

export interface TableDataResponse {
  data: DatabaseRecord[];
  total: number;
  page: number;
  totalPages: number;
}
