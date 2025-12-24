import { Router } from 'express';
import * as queryController from '../controllers/queryController';

const router = Router();

// POST /api/query - SQL 쿼리 실행
router.post('/', queryController.executeQuery);

export default router;
