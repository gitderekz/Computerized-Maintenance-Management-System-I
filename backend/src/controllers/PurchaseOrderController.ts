import { Request, Response, NextFunction } from 'express';
import { PurchaseOrderService } from '../services/PurchaseOrderService';
import { successResponse } from '../utils/helpers';

export class PurchaseOrderController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await PurchaseOrderService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Purchase orders retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Purchase order retrieved', po));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Purchase order created', po));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Purchase order updated', po));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await PurchaseOrderService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Purchase order deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async submit(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.submit(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Purchase order submitted', po));
    } catch (error) {
      next(error);
    }
  }

  static async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.approve(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Purchase order approved', po));
    } catch (error) {
      next(error);
    }
  }

  static async receive(req: Request, res: Response, next: NextFunction) {
    try {
      const po = await PurchaseOrderService.receive(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Purchase order received', po));
    } catch (error) {
      next(error);
    }
  }
}
