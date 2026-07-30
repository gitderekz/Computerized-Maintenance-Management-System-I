import { AuditLog } from '../models';
import { Request } from 'express';

export class AuditService {
  static async log(
    organizationId: number,
    userId: number | null,
    action: string,
    entity: string,
    entityId: number | null,
    oldValues: object | null,
    newValues: object | null,
    req?: Request
  ) {
    try {
      await AuditLog.create({
        organizationId,
        userId,
        action,
        entity,
        entityId,
        oldValues: oldValues || {},
        newValues: newValues || {},
        ipAddress: req?.ip || '',
        userAgent: req?.headers['user-agent'] || '',
      });
    } catch (error) {
      console.error('Audit log error:', error);
    }
  }

  static async getEntityLogs(entity: string, entityId: number, page: number = 1, limit: number = 50) {
    const offset = (page - 1) * limit;
    const { rows, count } = await AuditLog.findAndCountAll({
      where: { entity, entityId },
      include: [{ association: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] }],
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
    };
  }
}
