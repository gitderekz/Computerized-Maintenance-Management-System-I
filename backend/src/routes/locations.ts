import { Router } from 'express';
import { LocationController } from '../controllers/LocationController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('locations.view'), LocationController.getAll);
router.get('/tree', requirePermission('locations.view'), LocationController.getTree);
router.get('/:id', requirePermission('locations.view'), LocationController.getById);
router.post('/', requirePermission('locations.manage'), validate([
  { field: 'name', required: true },
]), LocationController.create);
router.put('/:id', requirePermission('locations.manage'), LocationController.update);
router.delete('/:id', requirePermission('locations.manage'), LocationController.delete);

export default router;
