import { Router } from 'express';
import { PurchaseOrderController } from '../controllers/PurchaseOrderController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('purchase_orders.manage'), PurchaseOrderController.getAll);
router.get('/:id', requirePermission('purchase_orders.manage'), PurchaseOrderController.getById);
router.post('/', requirePermission('purchase_orders.manage'), validate([
  { field: 'vendorId', required: true, type: 'number' },
]), PurchaseOrderController.create);
router.put('/:id', requirePermission('purchase_orders.manage'), PurchaseOrderController.update);
router.delete('/:id', requirePermission('purchase_orders.manage'), PurchaseOrderController.delete);

// Workflow
router.post('/:id/submit', requirePermission('purchase_orders.manage'), PurchaseOrderController.submit);
router.post('/:id/approve', requirePermission('purchase_orders.manage'), PurchaseOrderController.approve);
router.post('/:id/receive', requirePermission('purchase_orders.manage'), PurchaseOrderController.receive);

export default router;
