import { Request, Response, NextFunction } from 'express';
import { VendorService } from '../services/VendorService';
import { successResponse } from '../utils/helpers';

export class VendorController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await VendorService.findAll(req.user!.organizationId, req.query);
      res.json(successResponse('Vendors retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const vendor = await VendorService.findById(parseInt(req.params.id), req.user!.organizationId);
      res.json(successResponse('Vendor retrieved', vendor));
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const vendor = await VendorService.create(req.body, req.user!.userId, req.user!.organizationId);
      res.status(201).json(successResponse('Vendor created', vendor));
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const vendor = await VendorService.update(parseInt(req.params.id), req.body, req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Vendor updated', vendor));
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await VendorService.delete(parseInt(req.params.id), req.user!.userId, req.user!.organizationId);
      res.json(successResponse('Vendor deleted', result));
    } catch (error) {
      next(error);
    }
  }
}
