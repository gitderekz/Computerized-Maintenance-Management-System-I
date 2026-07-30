import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/UserService';
import { successResponse } from '../utils/helpers';

export class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await UserService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Users retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('User retrieved', user));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('User created', user));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('User updated', user));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await UserService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('User deleted', result));
    } catch (error) {
      next(error);
    }
  }

  static async toggleActive(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.toggleActive(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('User status toggled', user));
    } catch (error) {
      next(error);
    }
  }
}
