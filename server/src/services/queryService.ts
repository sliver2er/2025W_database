import { RowDataPacket, ResultSetHeader, FieldPacket } from 'mysql2';
import pool from '../config/database';

export interface QueryResult {
  rows?: any[];
  fields?: FieldPacket[];
  affectedRows?: number;
  insertId?: number;
  message?: string;
}

// SQL 쿼리 실행
export const executeQuery = async (sqlQuery: string): Promise<QueryResult> => {
  try {
    const trimmedQuery = sqlQuery.trim().toUpperCase();

    // SELECT 쿼리
    if (
      trimmedQuery.startsWith('SELECT') ||
      trimmedQuery.startsWith('SHOW') ||
      trimmedQuery.startsWith('DESCRIBE')
    ) {
      const [rows, fields] = await pool.query<RowDataPacket[]>(sqlQuery);
      return {
        rows,
        fields,
        message: `Query executed successfully. ${rows.length} rows returned.`,
      };
    }

    // INSERT, UPDATE, DELETE 쿼리
    const [result] = await pool.query<ResultSetHeader>(sqlQuery);
    return {
      affectedRows: result.affectedRows,
      insertId: result.insertId,
      message: `Query executed successfully. ${result.affectedRows} rows affected.`,
    };
  } catch (error: any) {
    throw new Error(`Query execution failed: ${error.message}`);
  }
};

// 쿼리 유효성 검증 (기본적인 검증)
export const validateQuery = (
  sqlQuery: string
): { valid: boolean; error?: string } => {
  const trimmedQuery = sqlQuery.trim();

  if (!trimmedQuery) {
    return { valid: false, error: 'Query cannot be empty' };
  }

  // 위험한 쿼리 차단 (DROP, TRUNCATE 등)
  const dangerousKeywords = ['DROP', 'TRUNCATE', 'ALTER'];
  const upperQuery = trimmedQuery.toUpperCase();

  for (const keyword of dangerousKeywords) {
    if (upperQuery.includes(keyword)) {
      return {
        valid: false,
        error: `Query contains dangerous keyword: ${keyword}`,
      };
    }
  }

  return { valid: true };
};
