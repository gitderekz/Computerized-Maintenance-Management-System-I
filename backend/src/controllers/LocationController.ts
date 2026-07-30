import { Request, Response, NextFunction } from 'express';
import { LocationService } from '../services/LocationService';
import { successResponse } from '../utils/helpers';

export class LocationController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await LocationService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Locations retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const location = await LocationService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Location retrieved', location));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const location = await LocationService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Location created', location));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const location = await LocationService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Location updated', location));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await LocationService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Location deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async getTree(req: Request, res: Response, next: NextFunction) {
    try {
      const tree = await LocationService.getTree(req.user!.organizationId);
      res.json(successResponse('Location tree retrieved', tree));
    } catch (error) {
      next(error);
    }
  }
}
