import { Request, Response, NextFunction } from 'express';
import { RoleService } from '../services/RoleService';
import { successResponse } from '../utils/helpers';

export class RoleController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const roles = await RoleService.findAll(req.user!.organizationId);
      res.json(successResponse('Roles retrieved', roles));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const role = await RoleService.findById(parseInt(req.params.id));
      res.json(successResponse('Role retrieved', role));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const role = await RoleService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Role created', role));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const role = await RoleService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Role updated', role));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await RoleService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Role deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async getPermissions(req: Request, res: Response, next: NextFunction) {
    try {
      const permissions = await RoleService.getAllPermissions();
      res.json(successResponse('Permissions retrieved', permissions));
    } catch (error) {
      next(error);
    }
  }
}
