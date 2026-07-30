import { Router } from 'express';
import { InspectionController } from '../controllers/InspectionController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('pm.view'), InspectionController.getAll);
router.get('/:id', requirePermission('pm.view'), InspectionController.getById);
router.post('/', requirePermission('pm.manage'), validate([
  { field: 'title', required: true },
  { field: 'assetId', required: true, type: 'number' },
  { field: 'type', required: true, enum: ['safety', 'quality', 'routine', 'regulatory', 'other'] },
]), InspectionController.create);
router.put('/:id', requirePermission('pm.manage'), InspectionController.update);
router.delete('/:id', requirePermission('pm.manage'), InspectionController.delete);

// Results
router.post('/:id/results', requirePermission('pm.manage'), InspectionController.addResult);
router.post('/:id/complete', requirePermission('pm.manage'), validate([
  { field: 'result', required: true, enum: ['pass', 'fail', 'conditional'] },
]), InspectionController.complete);

export default router;
