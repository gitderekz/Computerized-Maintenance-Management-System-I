import { InventoryPart, InventoryTransaction } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op, Sequelize } from 'sequelize';

export class InventoryService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, category, lowStock, sortBy = 'name', sortOrder = 'ASC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { partNumber: { [Op.like]: `%${search}%` } },
        { sku: { [Op.like]: `%${search}%` } },
      ];
    }
    if (category) where.category = category;
    if (lowStock === 'true') {
      where[Op.and] = [
        { quantity: { [Op.gt]: 0 } },
        { quantity: { [Op.lte]: Sequelize.col('reorderLevel') } },
      ];
    }

    const { rows, count } = await InventoryPart.findAndCountAll({
      where,
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const part = await InventoryPart.findOne({
      where: { id, organizationId },
      include: [
        { association: 'transactions', limit: 20, order: [['createdAt', 'DESC']] },
      ],
    });
    if (!part) throw new NotFoundError('Inventory Part');
    return part;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const part = await InventoryPart.create({ ...data, organizationId });

    await InventoryTransaction.create({
      partId: part.id,
      type: 'adjusted',
      quantity: data.quantity || 0,
      reference: 'Initial stock',
      userId: userId,
    } as any);

    await AuditService.log(organizationId, userId, 'create', 'InventoryPart', part.id, null, data);
    return part;
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const part = await InventoryPart.findOne({ where: { id, organizationId } });
    if (!part) throw new NotFoundError('Inventory Part');

    const oldValues = part.toJSON();
    await part.update(data);
    await AuditService.log(organizationId, userId, 'update', 'InventoryPart', id, oldValues, data);
    return part;
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const part = await InventoryPart.findOne({ where: { id, organizationId } });
    if (!part) throw new NotFoundError('Inventory Part');

    await AuditService.log(organizationId, userId, 'delete', 'InventoryPart', id, part.toJSON(), null);
    await part.destroy();
    return { message: 'Part deleted successfully' };
  }

  static async adjustStock(id: number, data: any, userId: number, organizationId: number) {
    const part = await InventoryPart.findOne({ where: { id, organizationId } });
    if (!part) throw new NotFoundError('Inventory Part');

    const { type, quantity, reference } = data;
    const oldQuantity = part.quantity;

    if (type === 'remove' && part.quantity < quantity) {
      throw new BusinessRuleError(`Insufficient stock. Available: ${part.quantity}, Requested: ${quantity}`);
    }

    const newQuantity = type === 'add' ? part.quantity + quantity : part.quantity - quantity;
    
    await part.update({ quantity: newQuantity });

    await InventoryTransaction.create({
      partId: id,
      type: type === 'add' ? 'received' : 'issued',
      quantity: type === 'add' ? quantity : -quantity,
      quantityBefore: oldQuantity,
      quantityAfter: newQuantity,
      reference: reference || 'Manual adjustment',
      userId: userId,
    } as any);

    await AuditService.log(organizationId, userId, 'stock_adjust', 'InventoryPart', id, 
      { quantity: oldQuantity }, { quantity: newQuantity });

    return part;
  }

  static async getTransactions(partId: number, organizationId: number, query: any) {
    const { page = 1, limit = 20 } = query;
    const part = await InventoryPart.findOne({ where: { id: partId, organizationId } });
    if (!part) throw new NotFoundError('Inventory Part');

    const { rows, count } = await InventoryTransaction.findAndCountAll({
      where: { partId },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async getLowStock(organizationId: number) {
    const parts = await InventoryPart.findAll({
      where: {
        organizationId,
        quantity: { [Op.lte]: Sequelize.col('reorderLevel') },
      },
      order: [['quantity', 'ASC']],
    });
    return parts;
  }

  static async getDashboardStats(organizationId: number) {
    const total = await InventoryPart.count({ where: { organizationId } });
    const lowStock = await InventoryPart.count({
      where: {
        organizationId,
        quantity: { [Op.lte]: Sequelize.col('reorderLevel') },
      },
    });
    const outOfStock = await InventoryPart.count({ where: { organizationId, quantity: 0 } });

    return { total, lowStock, outOfStock };
  }
}
