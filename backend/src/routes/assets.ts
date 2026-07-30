import { Router } from 'express';
import { AssetController } from '../controllers/AssetController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('assets.view'), AssetController.getAll);
router.get('/stats', requirePermission('assets.view'), AssetController.getStats);
router.get('/:id', requirePermission('assets.view'), AssetController.getById);
router.post('/', requirePermission('assets.create'), validate([
  { field: 'name', required: true },
  { field: 'type', required: true },
]), AssetController.create);
router.put('/:id', requirePermission('assets.edit'), AssetController.update);
router.delete('/:id', requirePermission('assets.delete'), AssetController.delete);

// Meter readings
router.get('/:id/meter-readings', requirePermission('assets.view'), AssetController.getMeterReadings);
router.post('/:id/meter-readings', requirePermission('assets.edit'), validate([
  { field: 'meterType', required: true },
  { field: 'reading', required: true, type: 'number' },
  { field: 'readingDate', required: true },
]), AssetController.addMeterReading);

// Costs & Downtime
router.get('/:id/costs', requirePermission('assets.view'), AssetController.getCosts);
router.get('/:id/downtime', requirePermission('assets.view'), AssetController.getDowntime);

export default router;
