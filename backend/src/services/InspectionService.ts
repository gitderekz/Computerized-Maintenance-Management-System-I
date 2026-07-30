import { Inspection, InspectionResult, Asset, WorkOrder } from '../models';
import { NotFoundError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class InspectionService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, type, assetId, 
            sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (type) where.type = type;
    if (assetId) where.assetId = assetId;

    const { rows, count } = await Inspection.findAndCountAll({
      where,
      include: [
        { association: 'asset', attributes: ['id', 'name', 'assetTag'] },
        { association: 'inspector', attributes: ['id', 'firstName', 'lastName'] },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const inspection = await Inspection.findOne({
      where: { id, organizationId },
      include: [
        { association: 'asset' },
        { association: 'inspector', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { association: 'workOrder' },
        { association: 'results', order: [['createdAt', 'ASC']] },
      ],
    });
    if (!inspection) throw new NotFoundError('Inspection');
    return inspection;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const inspection = await Inspection.create({
      ...data,
      organizationId,
      inspectedBy: userId,
      status: 'pending',
    });

    await AuditService.log(organizationId, userId, 'create', 'Inspection', inspection.id, null, data);
    return inspection;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const inspection = await Inspection.findOne({ where: { id, organizationId } });
    if (!inspection) throw new NotFoundError('Inspection');

    const oldValues = inspection.toJSON();
    await inspection.update(data);
    await AuditService.log(organizationId, userId, 'update', 'Inspection', id, oldValues, data);
    return inspection;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const inspection = await Inspection.findOne({ where: { id, organizationId } });
    if (!inspection) throw new NotFoundError('Inspection');

    await AuditService.log(organizationId, userId, 'delete', 'Inspection', id, inspection.toJSON(), null);
    await inspection.destroy();
    return { message: 'Inspection deleted successfully' };
  }

  static async addResult(inspectionId: number, data: any, userId: number, organizationId: number) {
    const inspection = await Inspection.findOne({ where: { id: inspectionId, organizationId } });
    if (!inspection) throw new NotFoundError('Inspection');

    const result = await InspectionResult.create({
      ...data,
      inspectionId,
    });

    return result;
  }

  static async completeInspection(inspectionId: number, data: any, userId: number, organizationId: number) {
    const inspection = await Inspection.findOne({ where: { id: inspectionId, organizationId } });
    if (!inspection) throw new NotFoundError('Inspection');

    await inspection.update({
      status: 'completed',
      completedDate: new Date(),
      result: data.result,
      notes: data.notes,
    });

    await AuditService.log(organizationId, userId, 'complete', 'Inspection', inspectionId, 
      { status: 'in_progress' }, { status: 'completed', result: data.result });

    return inspection;
  }
}
