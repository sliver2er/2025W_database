import { Request, Response } from 'express';
import * as tableService from '../services/tableService';
import { AppError } from '../types';

// 모든 테이블 목록 조회
export const getTables = async (_req: Request, res: Response): Promise<void> => {
  try {
    const tables = await tableService.getAllTables();
    res.json({ success: true, data: tables });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to get tables',
    });
  }
};

// 테이블 컬럼 정보 조회
export const getTableColumns = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const columns = await tableService.getTableColumns(tableName);
    res.json({ success: true, data: columns });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to get table columns',
    });
  }
};

// 테이블 데이터 조회 (페이지네이션)
export const getTableData = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;

    const result = await tableService.getTableData(tableName, page, limit);
    res.json({ success: true, data: result });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to get table data',
    });
  }
};
