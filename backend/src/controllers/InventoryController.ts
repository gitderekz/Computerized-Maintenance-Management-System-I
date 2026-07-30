import { Request, Response, NextFunction } from 'express';
import { InventoryService } from '../services/InventoryService';
import { successResponse } from '../utils/helpers';

export class InventoryController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InventoryService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Parts retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const part = await InventoryService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Part retrieved', part));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const part = await InventoryService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Part created', part));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const part = await InventoryService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Part updated', part));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InventoryService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Part deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async adjustStock(req: Request, res: Response, next: NextFunction) {
    try {
      const part = await InventoryService.adjustStock(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Stock adjusted', part));
    } catch (error) {
      next(error);
    }
  }

  static async getTransactions(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InventoryService.getTransactions(parseInt(req.params.id), req.user!.organizationId, req.query);
      res.json(successResponse('Transactions retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getLowStock(req: Request, res: Response, next: NextFunction) {
    try {
      const parts = await InventoryService.getLowStock(req.user!.organizationId);
      res.json(successResponse('Low stock parts retrieved', parts));
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await InventoryService.getDashboardStats(req.user!.organizationId);
      res.json(successResponse('Inventory stats retrieved', stats));
    } catch (error) {
      next(error);
    }
  }
}
