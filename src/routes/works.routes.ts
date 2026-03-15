import { Router } from 'express';
import * as WorksController from '../controllers/works.controller';

const router = Router();

router.get('/', WorksController.getAll);
router.post('/', WorksController.create);
router.put('/:id', WorksController.update);
router.delete('/:id', WorksController.remove);

export default router;
