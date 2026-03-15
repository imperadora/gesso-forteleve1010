import { Router } from 'express';
import * as TransactionsController from '../controllers/transactions.controller';

const router = Router();

router.get('/', TransactionsController.getAll);
router.post('/', TransactionsController.create);
router.delete('/:id', TransactionsController.remove);

export default router;
