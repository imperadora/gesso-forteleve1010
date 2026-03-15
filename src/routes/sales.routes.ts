import { Router } from 'express';
import * as SalesController from '../controllers/sales.controller';

const router = Router();

router.get('/', SalesController.getAll);
router.post('/', SalesController.create);
router.delete('/:id', SalesController.remove);

export default router;
