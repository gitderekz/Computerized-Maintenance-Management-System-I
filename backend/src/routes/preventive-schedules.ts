import { Router } from 'express';
import { PreventiveScheduleController } from '../controllers/PreventiveScheduleController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('pm.view'), PreventiveScheduleController.getAll);
router.get('/due', requirePermission('pm.view'), PreventiveScheduleController.getDue);
router.get('/:id', requirePermission('pm.view'), PreventiveScheduleController.getById);
router.post('/', requirePermission('pm.manage'), validate([
  { field: 'title', required: true },
  { field: 'assetId', required: true, type: 'number' },
  { field: 'frequencyType', required: true, enum: ['daily', 'weekly', 'monthly', 'quarterly', 'semi_annually', 'annually', 'meter_based', 'hybrid'] },
  { field: 'nextDueDate', required: true },
]), PreventiveScheduleController.create);
router.put('/:id', requirePermission('pm.manage'), PreventiveScheduleController.update);
router.delete('/:id', requirePermission('pm.manage'), PreventiveScheduleController.delete);

export default router;
