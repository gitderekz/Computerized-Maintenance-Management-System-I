import { Location } from '../models';
import { NotFoundError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class LocationService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 50, search, parentId, sortBy = 'name', sortOrder = 'ASC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { code: { [Op.like]: `%${search}%` } },
      ];
    }
    if (parentId === 'null') where.parentId = null;
    else if (parentId) where.parentId = parentId;

    const { rows, count } = await Location.findAndCountAll({
      where,
      include: [
        { association: 'parent', attributes: ['id', 'name'] },
        { association: 'children', attributes: ['id', 'name'], separate: true },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const location = await Location.findOne({
      where: { id, organizationId },
      include: [
        { association: 'parent', attributes: ['id', 'name'] },
        { association: 'children', attributes: ['id', 'name', 'code'] },
      ],
    });
    if (!location) throw new NotFoundError('Location');
    return location;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const location = await Location.create({ ...data, organizationId });
    await AuditService.log(organizationId, userId, 'create', 'Location', location.id, null, data);
    return location;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const location = await Location.findOne({ where: { id, organizationId } });
    if (!location) throw new NotFoundError('Location');

    const oldValues = location.toJSON();
    await location.update(data);
    await AuditService.log(organizationId, userId, 'update', 'Location', id, oldValues, data);
    return location;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const location = await Location.findOne({ where: { id, organizationId } });
    if (!location) throw new NotFoundError('Location');

    const childCount = await Location.count({ where: { parentId: id } });
    if (childCount > 0) {
      throw new Error('Cannot delete location with child locations');
    }

    await AuditService.log(organizationId, userId, 'delete', 'Location', id, location.toJSON(), null);
    await location.destroy();
    return { message: 'Location deleted successfully' };
  }

  static async getTree(organizationId: number) {
    const locations = await Location.findAll({
      where: { organizationId, parentId: null },
      include: [{ association: 'children', include: [{ association: 'children' }] }],
      order: [['name', 'ASC']],
    });
    return locations;
  }
}
