import { Router } from 'express';
import * as RecurringController from '../controllers/recurring_transactions.controller';

const router = Router();

router.get('/', RecurringController.getAll);
router.post('/', RecurringController.create);
router.delete('/:id', RecurringController.remove);

export default router;
