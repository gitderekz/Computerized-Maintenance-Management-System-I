import { Request, Response, NextFunction } from 'express';
import { PreventiveScheduleService } from '../services/PreventiveScheduleService';
import { successResponse } from '../utils/helpers';

export class PreventiveScheduleController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await PreventiveScheduleService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Schedules retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const schedule = await PreventiveScheduleService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Schedule retrieved', schedule));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const schedule = await PreventiveScheduleService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Schedule created', schedule));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const schedule = await PreventiveScheduleService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Schedule updated', schedule));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await PreventiveScheduleService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Schedule deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async getDue(req: Request, res: Response, next: NextFunction) {
    try {
      const schedules = await PreventiveScheduleService.getDueSchedules(req.user!.organizationId);
      res.json(successResponse('Due schedules retrieved', schedules));
    } catch (error) {
      next(error);
    }
  }
}
