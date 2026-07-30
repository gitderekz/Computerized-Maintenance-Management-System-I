import { Router } from 'express';
import { MaintenanceRequestController } from '../controllers/MaintenanceRequestController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('requests.view'), MaintenanceRequestController.getAll);
router.get('/stats', requirePermission('requests.view'), MaintenanceRequestController.getStats);
router.get('/:id', requirePermission('requests.view'), MaintenanceRequestController.getById);
router.post('/', requirePermission('requests.create'), validate([
  { field: 'title', required: true },
  { field: 'assetId', required: true, type: 'number' },
  { field: 'priority', required: true, enum: ['low', 'medium', 'high', 'critical'] },
]), MaintenanceRequestController.create);
router.put('/:id', requirePermission('requests.approve'), MaintenanceRequestController.update);
router.delete('/:id', requirePermission('requests.approve'), MaintenanceRequestController.delete);

// Approval workflow
router.post('/:id/approve', requirePermission('requests.approve'), MaintenanceRequestController.approve);
router.post('/:id/reject', requirePermission('requests.approve'), validate([
  { field: 'rejectionReason', required: true },
]), MaintenanceRequestController.reject);

export default router;
