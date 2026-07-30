import { Vendor, PurchaseOrder } from '../models';
import { NotFoundError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class VendorService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, sortBy = 'company', sortOrder = 'ASC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { company: { [Op.like]: `%${search}%` } },
        { contactPerson: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;

    const { rows, count } = await Vendor.findAndCountAll({
      where,
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const vendor = await Vendor.findOne({
      where: { id, organizationId },
      include: [
        { association: 'purchaseOrders', limit: 10, order: [['createdAt', 'DESC']] },
      ],
    });
    if (!vendor) throw new NotFoundError('Vendor');
    return vendor;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const vendor = await Vendor.create({ ...data, organizationId });
    await AuditService.log(organizationId, userId, 'create', 'Vendor', vendor.id, null, data);
    return vendor;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const vendor = await Vendor.findOne({ where: { id, organizationId } });
    if (!vendor) throw new NotFoundError('Vendor');

    const oldValues = vendor.toJSON();
    await vendor.update(data);
    await AuditService.log(organizationId, userId, 'update', 'Vendor', id, oldValues, data);
    return vendor;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const vendor = await Vendor.findOne({ where: { id, organizationId } });
    if (!vendor) throw new NotFoundError('Vendor');

    await AuditService.log(organizationId, userId, 'delete', 'Vendor', id, vendor.toJSON(), null);
    await vendor.destroy();
    return { message: 'Vendor deleted successfully' };
  }
}
