import { Router } from 'express';
import { RoleController } from '../controllers/RoleController';
import { authenticate, requirePermission } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('roles.manage'), RoleController.getAll);
router.get('/permissions', requirePermission('roles.manage'), RoleController.getPermissions);
router.get('/:id', requirePermission('roles.manage'), RoleController.getById);
router.post('/', requirePermission('roles.manage'), validate([
  { field: 'name', required: true },
  { field: 'slug', required: true },
]), RoleController.create);
router.put('/:id', requirePermission('roles.manage'), RoleController.update);
router.delete('/:id', requirePermission('roles.manage'), RoleController.delete);

export default router;
