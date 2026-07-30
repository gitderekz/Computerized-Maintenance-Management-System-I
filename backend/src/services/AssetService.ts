import { Asset, Location, WorkOrder, AssetMeterReading, MaintenanceCost, DowntimeRecord } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { generateAssetTag, paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class AssetService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, category, locationId, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { assetTag: { [Op.like]: `%${search}%` } },
        { serialNumber: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (category) where.category = category;
    if (locationId) where.locationId = locationId;

    const { rows, count } = await Asset.findAndCountAll({
      where,
      include: [{ association: 'location', attributes: ['id', 'name'] }],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const asset = await Asset.findOne({
      where: { id, organizationId },
      include: [
        { association: 'location' },
        { association: 'parent', attributes: ['id', 'name', 'assetTag'] },
        { association: 'workOrders', limit: 10, order: [['createdAt', 'DESC']] },
        { association: 'meterReadings', limit: 5, order: [['readingDate', 'DESC']] },
      ],
    });
    if (!asset) throw new NotFoundError('Asset');
    return asset;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const asset = await Asset.create({
      ...data,
      organizationId,
      assetTag: data.assetTag || generateAssetTag(),
      createdBy: userId,
    });

    await AuditService.log(organizationId, userId, 'create', 'Asset', asset.id, null, data);
    return asset;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const asset = await Asset.findOne({ where: { id, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    const oldValues = asset.toJSON();
    await asset.update(data);

    await AuditService.log(organizationId, userId, 'update', 'Asset', id, oldValues, data);
    return asset;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const asset = await Asset.findOne({ where: { id, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    await AuditService.log(organizationId, userId, 'delete', 'Asset', id, asset.toJSON(), null);
    await asset.destroy();
    return { message: 'Asset deleted successfully' };
  }

  static async getMeterReadings(assetId: number, organizationId: number, query: any) {
    const { page = 1, limit = 20 } = query;
    const asset = await Asset.findOne({ where: { id: assetId, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    const { rows, count } = await AssetMeterReading.findAndCountAll({
      where: { assetId },
      order: [['readingDate', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async addMeterReading(assetId: number, data: any, userId: number, organizationId: number) {
    const asset = await Asset.findOne({ where: { id: assetId, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    const reading = await AssetMeterReading.create({
      ...data,
      assetId,
      recordedBy: userId,
    });

    return reading;
  }

  static async getCosts(assetId: number, organizationId: number, query: any) {
    const { page = 1, limit = 20 } = query;
    const asset = await Asset.findOne({ where: { id: assetId, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    const { rows, count } = await MaintenanceCost.findAndCountAll({
      where: { assetId },
      order: [['date', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async getDowntime(assetId: number, organizationId: number, query: any) {
    const { page = 1, limit = 20 } = query;
    const asset = await Asset.findOne({ where: { id: assetId, organizationId } });
    if (!asset) throw new NotFoundError('Asset');

    const { rows, count } = await DowntimeRecord.findAndCountAll({
      where: { assetId },
      order: [['startTime', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async getDashboardStats(organizationId: number) {
    const total = await Asset.count({ where: { organizationId } });
    const active = await Asset.count({ where: { organizationId, status: 'active' } });
    const underMaintenance = await Asset.count({ where: { organizationId, status: 'under_maintenance' } });
    const down = await Asset.count({ where: { organizationId, status: 'down' } });

    return { total, active, underMaintenance, down };
  }
}
