import { Router } from 'express';
import authRoutes from './auth';
import assetRoutes from './assets';
import workOrderRoutes from './workorders';
import locationRoutes from './locations';
import maintenanceRequestRoutes from './maintenance-requests';
import preventiveScheduleRoutes from './preventive-schedules';
import inspectionRoutes from './inspections';
import inventoryRoutes from './inventory';
import vendorRoutes from './vendors';
import purchaseOrderRoutes from './purchase-orders';
import userRoutes from './users';
import roleRoutes from './roles';
import notificationRoutes from './notifications';
import dashboardRoutes from './dashboard';

const router = Router();

router.use('/auth', authRoutes);
router.use('/assets', assetRoutes);
router.use('/work-orders', workOrderRoutes);
router.use('/locations', locationRoutes);
router.use('/maintenance-requests', maintenanceRequestRoutes);
router.use('/preventive-schedules', preventiveScheduleRoutes);
router.use('/inspections', inspectionRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/vendors', vendorRoutes);
router.use('/purchase-orders', purchaseOrderRoutes);
router.use('/users', userRoutes);
router.use('/roles', roleRoutes);
router.use('/notifications', notificationRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
