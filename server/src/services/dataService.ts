import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '../config/database';
import { DatabaseRecord, WhereClause } from '../types';

// 데이터 삽입
export const insertData = async (
  tableName: string,
  data: DatabaseRecord
): Promise<number> => {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const placeholders = keys.map(() => '?').join(', ');
  const columns = keys.join(', ');

  const [result] = await pool.query<ResultSetHeader>(
    `INSERT INTO ?? (${columns}) VALUES (${placeholders})`,
    [tableName, ...values]
  );

  return result.insertId;
};

// 데이터 수정
export const updateData = async (
  tableName: string,
  data: DatabaseRecord,
  whereClause: WhereClause
): Promise<number> => {
  const setClause = Object.keys(data)
    .map((key) => `${key} = ?`)
    .join(', ');
  const whereKeys = Object.keys(whereClause);
  const whereString = whereKeys.map((key) => `${key} = ?`).join(' AND ');

  const values = [...Object.values(data), ...Object.values(whereClause)];

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE ?? SET ${setClause} WHERE ${whereString}`,
    [tableName, ...values]
  );

  return result.affectedRows;
};

// 데이터 삭제
export const deleteData = async (
  tableName: string,
  whereClause: WhereClause
): Promise<number> => {
  const whereKeys = Object.keys(whereClause);
  const whereString = whereKeys.map((key) => `${key} = ?`).join(' AND ');
  const values = Object.values(whereClause);

  const [result] = await pool.query<ResultSetHeader>(
    `DELETE FROM ?? WHERE ${whereString}`,
    [tableName, ...values]
  );

  return result.affectedRows;
};

// 단일 행 조회
export const getRowById = async (
  tableName: string,
  whereClause: WhereClause
): Promise<DatabaseRecord | null> => {
  const whereKeys = Object.keys(whereClause);
  const whereString = whereKeys.map((key) => `${key} = ?`).join(' AND ');
  const values = Object.values(whereClause);

  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM ?? WHERE ${whereString} LIMIT 1`,
    [tableName, ...values]
  );

  return rows[0] || null;
};
