import { Notification } from '../models';
import { getIO } from '../websocket';

export class NotificationService {
  static async create(
    userId: number,
    type: string,
    title: string,
    message: string,
    data: object = {}
  ) {
    const notification = await Notification.create({
      userId,
      type,
      title,
      message,
      data,
      isRead: false,
      readAt: null,
    } as any);

    // Send real-time notification via WebSocket
    try {
      const io = getIO();
      if (io) {
        io.to(`user:${userId}`).emit('notification', notification);
      }
    } catch (error) {
      console.error('WebSocket notification error:', error);
    }

    return notification;
  }

  static async getUserNotifications(userId: number, page: number = 1, limit: number = 20) {
    const offset = (page - 1) * limit;
    const { rows, count } = await Notification.findAndCountAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
      unreadCount: await Notification.count({ where: { userId, isRead: false } }),
    };
  }

  static async markAsRead(notificationId: number, userId: number) {
    const notification = await Notification.findOne({
      where: { id: notificationId, userId },
    });

    if (notification) {
      await notification.update({ isRead: true, readAt: new Date() });
    }

    return notification;
  }

  static async markAllAsRead(userId: number) {
    await Notification.update(
      { isRead: true, readAt: new Date() },
      { where: { userId, isRead: false } }
    );
  }

  static async getUnreadCount(userId: number): Promise<number> {
    return Notification.count({ where: { userId, isRead: false } });
  }

  static async notifyWorkOrderAssignment(workOrder: any, assignedUser: any) {
    await this.create(
      assignedUser.id,
      'work_order_assigned',
      'New Work Order Assigned',
      `You have been assigned to work order ${workOrder.workOrderNumber}: ${workOrder.title}`,
      { workOrderId: workOrder.id, workOrderNumber: workOrder.workOrderNumber }
    );
  }

  static async notifyMaintenanceDue(schedule: any) {
    // Notify assigned team/users
    const users = await schedule.getAsset({
      include: [{ association: 'organization' }],
    });
    // Implementation depends on team structure
  }

  static async notifyLowStock(part: any) {
    // Implementation for low stock alerts
  }
}
