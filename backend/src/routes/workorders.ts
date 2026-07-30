import { Router } from 'express';
import { WorkOrderController } from '../controllers/WorkOrderController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('work_orders.view'), WorkOrderController.getAll);
router.get('/stats', requirePermission('work_orders.view'), WorkOrderController.getStats);
router.get('/:id', requirePermission('work_orders.view'), WorkOrderController.getById);
router.post('/', requirePermission('work_orders.create'), validate([
  { field: 'title', required: true },
  { field: 'assetId', required: true, type: 'number' },
  { field: 'priority', required: true, enum: ['low', 'medium', 'high', 'critical'] },
]), WorkOrderController.create);
router.put('/:id', requirePermission('work_orders.edit'), WorkOrderController.update);
router.delete('/:id', requirePermission('work_orders.delete'), WorkOrderController.delete);

// Status transitions
router.patch('/:id/status', requirePermission('work_orders.edit'), validate([
  { field: 'status', required: true, enum: ['open', 'assigned', 'in_progress', 'on_hold', 'completed', 'closed', 'cancelled'] },
]), WorkOrderController.updateStatus);

// Tasks
router.post('/:id/tasks', requirePermission('work_orders.edit'), validate([
  { field: 'title', required: true },
]), WorkOrderController.addTask);
router.put('/:id/tasks/:taskId', requirePermission('work_orders.edit'), WorkOrderController.updateTask);
router.delete('/:id/tasks/:taskId', requirePermission('work_orders.edit'), WorkOrderController.deleteTask);

// Comments
router.post('/:id/comments', requirePermission('work_orders.edit'), validate([
  { field: 'content', required: true },
]), WorkOrderController.addComment);

export default router;
