import { Router } from 'express';
import tablesRouter from './tables';
import dataRouter from './data';
import queryRouter from './query';

const router = Router();

router.use('/tables', tablesRouter);
router.use('/data', dataRouter);
router.use('/query', queryRouter);

export default router;
