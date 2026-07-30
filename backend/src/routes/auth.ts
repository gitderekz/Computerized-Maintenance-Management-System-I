import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.post('/login', validate([
  { field: 'email', required: true, type: 'string' },
  { field: 'password', required: true, type: 'string' },
]), AuthController.login);

router.post('/refresh-token', validate([
  { field: 'refreshToken', required: true },
]), AuthController.refreshToken);

router.post('/logout', AuthController.logout);

router.get('/profile', authenticate, AuthController.getProfile);

router.put('/change-password', authenticate, validate([
  { field: 'currentPassword', required: true },
  { field: 'newPassword', required: true, minLength: 6 },
]), AuthController.changePassword);

export default router;
