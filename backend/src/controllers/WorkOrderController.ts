import { Request, Response, NextFunction } from 'express';
import { WorkOrderService } from '../services/WorkOrderService';
import { successResponse } from '../utils/helpers';

export class WorkOrderController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await WorkOrderService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Work orders retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const workOrder = await WorkOrderService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Work order retrieved', workOrder));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const workOrder = await WorkOrderService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Work order created', workOrder));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const workOrder = await WorkOrderService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Work order updated', workOrder));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await WorkOrderService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Work order deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const workOrder = await WorkOrderService.updateStatus(
        parseInt(req.params.id), req.body.status, req.user!.userId, req.user!.organizationId
      );
      res.json(successResponse('Status updated', workOrder));
    } catch (error) {
      next(error);
    }
  }

  static async addTask(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await WorkOrderService.addTask(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Task added', task));
    } catch (error) {
      next(error);
    }
  }

  static async updateTask(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await WorkOrderService.updateTask(
        parseInt(req.params.id), parseInt(req.params.taskId), req.body, req.user!.organizationId
      );
      res.json(successResponse('Task updated', task));
    } catch (error) {
      next(error);
    }
  }

  static async deleteTask(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await WorkOrderService.deleteTask(parseInt(req.params.id), parseInt(req.params.taskId), req.user!.organizationId);
      res.json(successResponse('Task deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async addComment(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await WorkOrderService.addComment(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Comment added', comment));
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await WorkOrderService.getDashboardStats(req.user!.organizationId);
      res.json(successResponse('Work order stats retrieved', stats));
    } catch (error) {
      next(error);
    }
  }
}
