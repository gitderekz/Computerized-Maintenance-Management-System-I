import { MaintenanceRequest, Asset, User } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { generateRequestNumber, paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { NotificationService } from './NotificationService';
import { Op } from 'sequelize';

export class MaintenanceRequestService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, priority, assetId, 
            requestedBy, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { requestNumber: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assetId) where.assetId = assetId;
    if (requestedBy) where.requestedBy = requestedBy;

    const { rows, count } = await MaintenanceRequest.findAndCountAll({
      where,
      include: [
        { association: 'asset', attributes: ['id', 'name', 'assetTag'] },
        { association: 'requester', attributes: ['id', 'firstName', 'lastName'] },
        { association: 'workOrder', attributes: ['id', 'workOrderNumber', 'status'] },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const request = await MaintenanceRequest.findOne({
      where: { id, organizationId },
      include: [
        { association: 'asset' },
        { association: 'requester', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { association: 'workOrder' },
      ],
    });
    if (!request) throw new NotFoundError('Maintenance Request');
    return request;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const request = await MaintenanceRequest.create({
      ...data,
      organizationId,
      requestNumber: generateRequestNumber(),
      requestedBy: userId,
      status: 'submitted',
    });

    await AuditService.log(organizationId, userId, 'create', 'MaintenanceRequest', request.id, null, data);
    return request;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const request = await MaintenanceRequest.findOne({ where: { id, organizationId } });
    if (!request) throw new NotFoundError('Maintenance Request');

    const oldValues = request.toJSON();
    await request.update(data);
    await AuditService.log(organizationId, userId, 'update', 'MaintenanceRequest', id, oldValues, data);
    return request;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const request = await MaintenanceRequest.findOne({ where: { id, organizationId } });
    if (!request) throw new NotFoundError('Maintenance Request');

    await AuditService.log(organizationId, userId, 'delete', 'MaintenanceRequest', id, request.toJSON(), null);
    await request.destroy();
    return { message: 'Request deleted successfully' };
  }

  static async approve(id: number, userId: number, organizationId: number) {
    const request = await MaintenanceRequest.findOne({ where: { id, organizationId } });
    if (!request) throw new NotFoundError('Maintenance Request');
    if (request.status !== 'submitted') throw new BusinessRuleError('Only submitted requests can be approved');

    await request.update({ status: 'approved', approvedBy: userId, approvedAt: new Date() });
    await AuditService.log(organizationId, userId, 'approve', 'MaintenanceRequest', id, { status: 'submitted' }, { status: 'approved' });

    return request;
  }

  static async reject(id: number, data: any, userId: number, organizationId: number) {
    const request = await MaintenanceRequest.findOne({ where: { id, organizationId } });
    if (!request) throw new NotFoundError('Maintenance Request');
    if (request.status !== 'submitted') throw new BusinessRuleError('Only submitted requests can be rejected');

    await request.update({ status: 'rejected', rejectionReason: data.rejectionReason });
    await AuditService.log(organizationId, userId, 'reject', 'MaintenanceRequest', id, { status: 'submitted' }, { status: 'rejected' });

    return request;
  }

  static async getDashboardStats(organizationId: number) {
    const total = await MaintenanceRequest.count({ where: { organizationId } });
    const pending = await MaintenanceRequest.count({ where: { organizationId, status: 'submitted' } });
    const approved = await MaintenanceRequest.count({ where: { organizationId, status: 'approved' } });
    const rejected = await MaintenanceRequest.count({ where: { organizationId, status: 'rejected' } });

    return { total, pending, approved, rejected };
  }
}
