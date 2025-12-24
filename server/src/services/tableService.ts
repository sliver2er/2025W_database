import { RowDataPacket, ResultSetHeader } from 'mysql2';
import pool from '../config/database';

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

// 데이터베이스의 모든 테이블 목록 조회
export const getAllTables = async (): Promise<TableInfo[]> => {
  const [rows] = await pool.query<RowDataPacket[]>('SHOW TABLES');
  const tableNames = rows.map((row) => Object.values(row)[0] as string);

  const tablesInfo: TableInfo[] = [];
  for (const tableName of tableNames) {
    const [countResult] = await pool.query<RowDataPacket[]>(
      `SELECT COUNT(*) as count FROM ??`,
      [tableName]
    );
    tablesInfo.push({
      tableName,
      rowCount: countResult[0].count,
    });
  }

  return tablesInfo;
};

// 특정 테이블의 컬럼 정보 조회
export const getTableColumns = async (
  tableName: string
): Promise<ColumnInfo[]> => {
  const [rows] = await pool.query<RowDataPacket[]>('DESCRIBE ??', [tableName]);
  return rows as ColumnInfo[];
};

// 특정 테이블의 데이터 조회 (페이지네이션)
export const getTableData = async (
  tableName: string,
  page: number = 1,
  limit: number = 50
): Promise<{
  data: any[];
  total: number;
  page: number;
  totalPages: number;
}> => {
  const offset = (page - 1) * limit;

  const [countResult] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) as count FROM ??`,
    [tableName]
  );
  const total = countResult[0].count;

  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM ?? LIMIT ? OFFSET ?`,
    [tableName, limit, offset]
  );

  return {
    data: rows,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};
