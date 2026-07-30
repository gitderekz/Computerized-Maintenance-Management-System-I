import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('users.view'), UserController.getAll);
router.get('/:id', requirePermission('users.view'), UserController.getById);
router.post('/', requirePermission('users.manage'), validate([
  { field: 'firstName', required: true },
  { field: 'lastName', required: true },
  { field: 'email', required: true },
]), UserController.create);
router.put('/:id', requirePermission('users.manage'), UserController.update);
router.delete('/:id', requirePermission('users.manage'), UserController.delete);
router.patch('/:id/toggle-active', requirePermission('users.manage'), UserController.toggleActive);

export default router;
