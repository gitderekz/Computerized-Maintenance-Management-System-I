import { Request, Response, NextFunction } from 'express';
import { AssetService } from '../services/AssetService';
import { successResponse } from '../utils/helpers';

export class AssetController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AssetService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Assets retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const asset = await AssetService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Asset retrieved', asset));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const asset = await AssetService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Asset created', asset));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const asset = await AssetService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Asset updated', asset));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AssetService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Asset deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async getMeterReadings(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AssetService.getMeterReadings(parseInt(req.params.id), req.user!.organizationId, req.query);
      res.json(successResponse('Meter readings retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async addMeterReading(req: Request, res: Response, next: NextFunction) {
    try {
      const reading = await AssetService.addMeterReading(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Meter reading added', reading));
    } catch (error) {
      next(error);
    }
  }

  static async getCosts(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AssetService.getCosts(parseInt(req.params.id), req.user!.organizationId, req.query);
      res.json(successResponse('Costs retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getDowntime(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AssetService.getDowntime(parseInt(req.params.id), req.user!.organizationId, req.query);
      res.json(successResponse('Downtime records retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await AssetService.getDashboardStats(req.user!.organizationId);
      res.json(successResponse('Asset stats retrieved', stats));
    } catch (error) {
      next(error);
    }
  }
}
