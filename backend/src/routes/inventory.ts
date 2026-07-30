import { Router } from 'express';
import { InventoryController } from '../controllers/InventoryController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('inventory.view'), InventoryController.getAll);
router.get('/low-stock', requirePermission('inventory.view'), InventoryController.getLowStock);
router.get('/stats', requirePermission('inventory.view'), InventoryController.getStats);
router.get('/:id', requirePermission('inventory.view'), InventoryController.getById);
router.post('/', requirePermission('inventory.manage'), validate([
  { field: 'name', required: true },
  { field: 'partNumber', required: true },
  { field: 'unitCost', required: true, type: 'number' },
]), InventoryController.create);
router.put('/:id', requirePermission('inventory.manage'), InventoryController.update);
router.delete('/:id', requirePermission('inventory.manage'), InventoryController.delete);

// Stock adjustments
router.post('/:id/adjust-stock', requirePermission('inventory.adjust'), validate([
  { field: 'type', required: true, enum: ['add', 'remove'] },
  { field: 'quantity', required: true, type: 'number', min: 1 },
  { field: 'reference', required: true },
]), InventoryController.adjustStock);

// Transactions
router.get('/:id/transactions', requirePermission('inventory.view'), InventoryController.getTransactions);

export default router;
