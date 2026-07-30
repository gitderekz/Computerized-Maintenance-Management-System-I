import { WorkOrder, WorkOrderTask, WorkOrderComment, User } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { generateWorkOrderNumber, paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { NotificationService } from './NotificationService';
import { Op } from 'sequelize';

export class WorkOrderService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, priority, assetId, assignedTo, 
            fromDate, toDate, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { workOrderNumber: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assetId) where.assetId = assetId;
    if (assignedTo) where.assignedTo = assignedTo;
    if (fromDate || toDate) {
      where.createdAt = {};
      if (fromDate) where.createdAt[Op.gte] = new Date(fromDate);
      if (toDate) where.createdAt[Op.lte] = new Date(toDate);
    }

    const { rows, count } = await WorkOrder.findAndCountAll({
      where,
      include: [
        { association: 'asset', attributes: ['id', 'name', 'assetTag'] },
        { association: 'assignee', attributes: ['id', 'firstName', 'lastName'] },
        { association: 'creator', attributes: ['id', 'firstName', 'lastName'] },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({
      where: { id, organizationId },
      include: [
        { association: 'asset' },
        { association: 'assignee', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { association: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { association: 'tasks', order: [['sortOrder', 'ASC']] },
        { association: 'comments', include: [{ association: 'user', attributes: ['id', 'firstName', 'lastName'] }], order: [['createdAt', 'ASC']] },
        { association: 'attachments' },
        { association: 'parts', include: [{ association: 'part', attributes: ['id', 'name', 'partNumber', 'unitCost'] }] },
      ],
    });
    if (!workOrder) throw new NotFoundError('Work Order');
    return workOrder;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.create({
      ...data,
      organizationId,
      workOrderNumber: generateWorkOrderNumber(),
      createdBy: userId,
    });

    await AuditService.log(organizationId, userId, 'create', 'WorkOrder', workOrder.id, null, data);

    if (data.assignedTo) {
      const assignedUser = await User.findByPk(data.assignedTo);
      if (assignedUser) {
        await NotificationService.notifyWorkOrderAssignment(workOrder, assignedUser);
      }
    }

    return workOrder;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const oldValues = workOrder.toJSON();
    await workOrder.update(data);

    await AuditService.log(organizationId, userId, 'update', 'WorkOrder', id, oldValues, data);

    if (data.assignedTo && data.assignedTo !== oldValues.assignedTo) {
      const assignedUser = await User.findByPk(data.assignedTo);
      if (assignedUser) {
        await NotificationService.notifyWorkOrderAssignment(workOrder, assignedUser);
      }
    }

    return workOrder;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    await AuditService.log(organizationId, userId, 'delete', 'WorkOrder', id, workOrder.toJSON(), null);
    await workOrder.destroy();
    return { message: 'Work order deleted successfully' };
  }

  static async updateStatus(id: number, status: string, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const validTransitions: any = {
      draft: ['submitted', 'cancelled'],
      submitted: ['pending_approval', 'cancelled'],
      pending_approval: ['approved', 'cancelled'],
      approved: ['assigned', 'scheduled', 'cancelled'],
      assigned: ['scheduled', 'in_progress', 'cancelled'],
      scheduled: ['in_progress', 'cancelled'],
      in_progress: ['on_hold', 'completed', 'cancelled'],
      on_hold: ['in_progress', 'cancelled'],
      completed: ['pending_verification', 'closed'],
      pending_verification: ['closed'],
      closed: [],
      cancelled: [],
    };

    const allowed = validTransitions[workOrder.status] || [];
    if (!allowed.includes(status)) {
      throw new BusinessRuleError(`Cannot transition from ${workOrder.status} to ${status}`);
    }

    const updateData: any = { status };
    if (status === 'in_progress') updateData.actualStart = new Date();
    if (status === 'completed') updateData.actualEnd = new Date();

    await workOrder.update(updateData);
    await AuditService.log(organizationId, userId, 'status_change', 'WorkOrder', id, { status: workOrder.status }, { status });

    return workOrder;
  }

  static async addTask(workOrderId: number, data: any, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id: workOrderId, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const task = await WorkOrderTask.create({ ...data, workOrderId });
    return task;
  }

  static async updateTask(workOrderId: number, taskId: number, data: any, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id: workOrderId, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const task = await WorkOrderTask.findOne({ where: { id: taskId, workOrderId } });
    if (!task) throw new NotFoundError('Task');

    await task.update(data);
    return task;
  }

  static async deleteTask(workOrderId: number, taskId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id: workOrderId, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const task = await WorkOrderTask.findOne({ where: { id: taskId, workOrderId } });
    if (!task) throw new NotFoundError('Task');

    await task.destroy();
    return { message: 'Task deleted' };
  }

  static async addComment(workOrderId: number, data: any, userId: number, organizationId: number) {
    const workOrder = await WorkOrder.findOne({ where: { id: workOrderId, organizationId } });
    if (!workOrder) throw new NotFoundError('Work Order');

    const comment = await WorkOrderComment.create({
      workOrderId,
      userId,
      content: data.content,
    } as any);

    return WorkOrderComment.findByPk(comment.id, {
      include: [{ association: 'user', attributes: ['id', 'firstName', 'lastName'] }],
    });
  }

  static async getDashboardStats(organizationId: number) {
    const total = await WorkOrder.count({ where: { organizationId } });
    const draft = await WorkOrder.count({ where: { organizationId, status: 'draft' } });
    const inProgress = await WorkOrder.count({ where: { organizationId, status: 'in_progress' } });
    const completed = await WorkOrder.count({ where: { organizationId, status: ['completed', 'closed'] } });
    const overdue = await WorkOrder.count({
      where: { organizationId, status: { [Op.notIn]: ['completed', 'closed', 'cancelled'] }, scheduledEnd: { [Op.lt]: new Date() } },
    });

    return { total, draft, inProgress, completed, overdue };
  }
}
