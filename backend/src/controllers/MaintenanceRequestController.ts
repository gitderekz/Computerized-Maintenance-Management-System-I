import { Request, Response, NextFunction } from 'express';
import { MaintenanceRequestService } from '../services/MaintenanceRequestService';
import { successResponse } from '../utils/helpers';

export class MaintenanceRequestController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await MaintenanceRequestService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Requests retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await MaintenanceRequestService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Request retrieved', request));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await MaintenanceRequestService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Request created', request));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await MaintenanceRequestService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Request updated', request));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await MaintenanceRequestService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Request deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await MaintenanceRequestService.approve(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Request approved', request));
    } catch (error) {
      next(error);
    }
  }

  static async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await MaintenanceRequestService.reject(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Request rejected', request));
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await MaintenanceRequestService.getDashboardStats(req.user!.organizationId);
      res.json(successResponse('Request stats retrieved', stats));
    } catch (error) {
      next(error);
    }
  }
}
