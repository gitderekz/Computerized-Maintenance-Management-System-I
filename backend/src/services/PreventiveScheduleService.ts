import { PreventiveSchedule, ChecklistItem, Asset, WorkOrder } from '../models';
import { NotFoundError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class PreventiveScheduleService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, frequency, assetId, 
            sortBy = 'nextDueDate', sortOrder = 'ASC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (frequency) where.frequency = frequency;
    if (assetId) where.assetId = assetId;

    const { rows, count } = await PreventiveSchedule.findAndCountAll({
      where,
      include: [
        { association: 'asset', attributes: ['id', 'name', 'assetTag'] },
        { association: 'checklistItems', separate: true },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const schedule = await PreventiveSchedule.findOne({
      where: { id, organizationId },
      include: [
        { association: 'asset' },
        { association: 'checklistItems', order: [['sortOrder', 'ASC']] },
        { association: 'workOrders', limit: 10, order: [['createdAt', 'DESC']] },
      ],
    });
    if (!schedule) throw new NotFoundError('Preventive Schedule');
    return schedule;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const { checklistItems, ...scheduleData } = data;

    const schedule = await PreventiveSchedule.create({
      ...scheduleData,
      organizationId,
      createdBy: userId,
    });

    if (checklistItems && checklistItems.length > 0) {
      const items = checklistItems.map((item: any, index: number) => ({
        ...item,
        scheduleId: schedule.id,
        sortOrder: index,
      }));
      await ChecklistItem.bulkCreate(items);
    }

    await AuditService.log(organizationId, userId, 'create', 'PreventiveSchedule', schedule.id, null, data);
    return this.findById(schedule.id, organizationId);
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const schedule = await PreventiveSchedule.findOne({ where: { id, organizationId } });
    if (!schedule) throw new NotFoundError('Preventive Schedule');

    const { checklistItems, ...scheduleData } = data;
    const oldValues = schedule.toJSON();
    await schedule.update(scheduleData);

    if (checklistItems) {
      await ChecklistItem.destroy({ where: { scheduleId: id } });
      const items = checklistItems.map((item: any, index: number) => ({
        ...item,
        scheduleId: id,
        sortOrder: index,
      }));
      await ChecklistItem.bulkCreate(items);
    }

    await AuditService.log(organizationId, userId, 'update', 'PreventiveSchedule', id, oldValues, data);
    return this.findById(schedule.id, organizationId);
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const schedule = await PreventiveSchedule.findOne({ where: { id, organizationId } });
    if (!schedule) throw new NotFoundError('Preventive Schedule');

    await AuditService.log(organizationId, userId, 'delete', 'PreventiveSchedule', id, schedule.toJSON(), null);
    await schedule.destroy();
    return { message: 'Schedule deleted successfully' };
  }

  static async getDueSchedules(organizationId: number) {
    const schedules = await PreventiveSchedule.findAll({
      where: {
        organizationId,
        status: 'active',
        nextDueDate: { [Op.lte]: new Date() },
      },
      include: [{ association: 'asset', attributes: ['id', 'name', 'assetTag'] }],
    });
    return schedules;
  }
}
