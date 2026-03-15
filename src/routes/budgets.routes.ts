import { Router } from 'express';
import * as BudgetsController from '../controllers/budgets.controller';

const router = Router();

router.get('/', BudgetsController.getAll);
router.post('/', BudgetsController.create);
router.delete('/:id', BudgetsController.remove);

export default router;
