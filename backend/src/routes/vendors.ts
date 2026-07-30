import { Router } from 'express';
import { VendorController } from '../controllers/VendorController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('vendors.view'), VendorController.getAll);
router.get('/:id', requirePermission('vendors.view'), VendorController.getById);
router.post('/', requirePermission('vendors.manage'), validate([
  { field: 'company', required: true },
]), VendorController.create);
router.put('/:id', requirePermission('vendors.manage'), VendorController.update);
router.delete('/:id', requirePermission('vendors.manage'), VendorController.delete);

export default router;
