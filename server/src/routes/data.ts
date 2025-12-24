import { Router } from 'express';
import * as dataController from '../controllers/dataController';

const router = Router();

// POST /api/data/:tableName - 데이터 추가
router.post('/:tableName', dataController.createData);

// PUT /api/data/:tableName - 데이터 수정
router.put('/:tableName', dataController.updateData);

// DELETE /api/data/:tableName - 데이터 삭제
router.delete('/:tableName', dataController.deleteData);

// GET /api/data/:tableName/row - 단일 행 조회
router.get('/:tableName/row', dataController.getRowById);

export default router;
