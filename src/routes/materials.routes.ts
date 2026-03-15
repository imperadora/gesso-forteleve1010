import { Router } from 'express';
import * as MaterialsController from '../controllers/materials.controller';

const router = Router();

router.get('/', MaterialsController.getAll);
router.post('/', MaterialsController.create);
router.put('/:id', MaterialsController.update);
router.delete('/:id', MaterialsController.remove);

export default router;
