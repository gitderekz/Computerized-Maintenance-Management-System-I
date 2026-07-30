import { Request, Response, NextFunction } from 'express';
import { AssetService } from '../services/AssetService';
import { WorkOrderService } from '../services/WorkOrderService';
import { MaintenanceRequestService } from '../services/MaintenanceRequestService';
import { InventoryService } from '../services/InventoryService';
import { successResponse } from '../utils/helpers';

export class DashboardController {
  static async getSummary(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = req.user!.organizationId;

      const [assetStats, woStats, requestStats, inventoryStats] = await Promise.all([
        AssetService.getDashboardStats(orgId),
        WorkOrderService.getDashboardStats(orgId),
        MaintenanceRequestService.getDashboardStats(orgId),
        InventoryService.getDashboardStats(orgId),
      ]);

      const summary = {
        assets: assetStats,
        workOrders: woStats,
        maintenanceRequests: requestStats,
        inventory: inventoryStats,
      };

      res.json(successResponse('Dashboard summary retrieved', summary));
    } catch (error) {
      next(error);
    }
  }
}
