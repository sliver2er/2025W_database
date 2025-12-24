import { Router } from 'express';
import * as tableController from '../controllers/tableController';

const router = Router();

// GET /api/tables - 모든 테이블 목록 조회
router.get('/', tableController.getTables);

// GET /api/tables/:tableName/columns - 테이블 컬럼 정보 조회
router.get('/:tableName/columns', tableController.getTableColumns);

// GET /api/tables/:tableName/data - 테이블 데이터 조회 (페이지네이션)
router.get('/:tableName/data', tableController.getTableData);

export default router;
