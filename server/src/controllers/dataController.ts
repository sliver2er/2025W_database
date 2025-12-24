import { Request, Response } from 'express';
import * as dataService from '../services/dataService';
import { AppError } from '../types';

// 데이터 추가
export const createData = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const data = req.body;

    const insertId = await dataService.insertData(tableName, data);
    res.status(201).json({
      success: true,
      message: 'Data created successfully',
      insertId,
    });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to create data',
    });
  }
};

// 데이터 수정
export const updateData = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const { data, where } = req.body;

    if (!where || Object.keys(where).length === 0) {
      res.status(400).json({
        success: false,
        error: 'WHERE clause is required for UPDATE operation',
      });
      return;
    }

    const affectedRows = await dataService.updateData(tableName, data, where);
    res.json({
      success: true,
      message: `${affectedRows} row(s) updated successfully`,
      affectedRows,
    });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to update data',
    });
  }
};

// 데이터 삭제
export const deleteData = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const where = req.body;

    if (!where || Object.keys(where).length === 0) {
      res.status(400).json({
        success: false,
        error: 'WHERE clause is required for DELETE operation',
      });
      return;
    }

    const affectedRows = await dataService.deleteData(tableName, where);
    res.json({
      success: true,
      message: `${affectedRows} row(s) deleted successfully`,
      affectedRows,
    });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to delete data',
    });
  }
};

// 단일 행 조회
export const getRowById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { tableName } = req.params;
    const where = req.query as Record<string, string>;

    const row = await dataService.getRowById(tableName, where);
    if (!row) {
      res.status(404).json({ success: false, error: 'Row not found' });
      return;
    }

    res.json({ success: true, data: row });
  } catch (error) {
    const err = error as AppError;
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message || 'Failed to get row',
    });
  }
};
