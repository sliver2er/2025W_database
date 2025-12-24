import { DatabaseRecord } from '../database';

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
