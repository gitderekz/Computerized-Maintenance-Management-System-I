import { Request, Response, NextFunction } from 'express';
import { InspectionService } from '../services/InspectionService';
import { successResponse } from '../utils/helpers';

export class InspectionController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InspectionService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Inspections retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const inspection = await InspectionService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Inspection retrieved', inspection));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const inspection = await InspectionService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Inspection created', inspection));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const inspection = await InspectionService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Inspection updated', inspection));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InspectionService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Inspection deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async addResult(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await InspectionService.addResult(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Result added', result));
    } catch (error) {
      next(error);
    }
  }

  static async complete(req: Request, res: Response, next: NextFunction) {
    try {
      const inspection = await InspectionService.completeInspection(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Inspection completed', inspection));
    } catch (error) {
      next(error);
    }
  }
}
