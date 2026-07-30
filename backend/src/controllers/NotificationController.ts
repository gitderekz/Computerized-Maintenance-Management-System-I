import { Request, Response, NextFunction } from 'express';
import { NotificationService } from '../services/NotificationService';
import { successResponse } from '../utils/helpers';

export class NotificationController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await NotificationService.getUserNotifications(req.user!.userId, parseInt(req.query.page as string) || 1);
      res.json(successResponse('Notifications retrieved', result));
    } catch (error) {
      next(error);
    }
  }

  static async markAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const notification = await NotificationService.markAsRead(parseInt(req.params.id), req.user!.userId);
      res.json(successResponse('Notification marked as read', notification));
    } catch (error) {
      next(error);
    }
  }

  static async markAllAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      await NotificationService.markAllAsRead(req.user!.userId);
      res.json(successResponse('All notifications marked as read'));
    } catch (error) {
      next(error);
    }
  }

  static async getUnreadCount(req: Request, res: Response, next: NextFunction) {
    try {
      const count = await NotificationService.getUnreadCount(req.user!.userId);
      res.json(successResponse('Unread count retrieved', { count }));
    } catch (error) {
      next(error);
    }
  }
}
