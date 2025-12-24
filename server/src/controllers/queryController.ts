import { Request, Response } from 'express';
import * as queryService from '../services/queryService';

// SQL 쿼리 실행
export const executeQuery = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { query } = req.body;

    if (!query) {
      res.status(400).json({
        success: false,
        error: 'Query is required',
      });
      return;
    }

    // 쿼리 유효성 검증
    const validation = queryService.validateQuery(query);
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: validation.error,
      });
      return;
    }

    const result = await queryService.executeQuery(query);
    res.json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
