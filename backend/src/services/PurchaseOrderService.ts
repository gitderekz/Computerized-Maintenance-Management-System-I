import { PurchaseOrder, PurchaseOrderItem, Vendor, InventoryPart } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { generateOrderNumber, paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class PurchaseOrderService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, status, vendorId, 
            sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { orderNumber: { [Op.like]: `%${search}%` } },
        { reference: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (vendorId) where.vendorId = vendorId;

    const { rows, count } = await PurchaseOrder.findAndCountAll({
      where,
      include: [
        { association: 'vendor', attributes: ['id', 'company'] },
        { association: 'items', separate: true },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({
      where: { id, organizationId },
      include: [
        { association: 'vendor' },
        { association: 'items', include: [{ association: 'part', attributes: ['id', 'name', 'partNumber'] }] },
      ],
    });
    if (!po) throw new NotFoundError('Purchase Order');
    return po;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const { items, ...poData } = data;

    const po = await PurchaseOrder.create({
      ...poData,
      organizationId,
      orderNumber: generateOrderNumber('PO'),
      createdBy: userId,
      status: 'draft',
    });

    if (items && items.length > 0) {
      const orderItems = items.map((item: any) => ({
        ...item,
        purchaseOrderId: po.id,
        description: item.description || item.partId ? 'Part order' : 'Item',
        unitPrice: item.unitCost || item.unitPrice || 0,
        totalPrice: (item.unitCost || item.unitPrice || 0) * (item.quantity || 0),
      }));
      await PurchaseOrderItem.bulkCreate(orderItems);
    }

    await AuditService.log(organizationId, userId, 'create', 'PurchaseOrder', po.id, null, data);
    return this.findById(po.id, organizationId);
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({ where: { id, organizationId } });
    if (!po) throw new NotFoundError('Purchase Order');

    const { items, ...poData } = data;
    const oldValues = po.toJSON();
    await po.update(poData);

    if (items) {
      await PurchaseOrderItem.destroy({ where: { purchaseOrderId: id } });
      const orderItems = items.map((item: any) => ({
        ...item,
        purchaseOrderId: id,
        description: item.description || item.partId ? 'Part order' : 'Item',
        unitPrice: item.unitCost || item.unitPrice || 0,
        totalPrice: (item.unitCost || item.unitPrice || 0) * (item.quantity || 0),
      }));
      await PurchaseOrderItem.bulkCreate(orderItems);
    }

    await AuditService.log(organizationId, userId, 'update', 'PurchaseOrder', id, oldValues, data);
    return this.findById(po.id, organizationId);
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({ where: { id, organizationId } });
    if (!po) throw new NotFoundError('Purchase Order');

    await AuditService.log(organizationId, userId, 'delete', 'PurchaseOrder', id, po.toJSON(), null);
    await po.destroy();
    return { message: 'Purchase order deleted successfully' };
  }

  static async submit(id: number, userId: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({ where: { id, organizationId } });
    if (!po) throw new NotFoundError('Purchase Order');
    if (po.status !== 'draft') throw new BusinessRuleError('Only draft orders can be submitted');

    await po.update({ status: 'pending_approval', submittedAt: new Date() } as any);
    await AuditService.log(organizationId, userId, 'submit', 'PurchaseOrder', id, { status: 'draft' }, { status: 'pending_approval' });
    return po;
  }

  static async approve(id: number, userId: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({ where: { id, organizationId } });
    if (!po) throw new NotFoundError('Purchase Order');
    if (po.status !== 'pending_approval') throw new BusinessRuleError('Only submitted orders can be approved');

    await po.update({ status: 'approved', approvedBy: userId, approvedAt: new Date() });
    await AuditService.log(organizationId, userId, 'approve', 'PurchaseOrder', id, { status: 'pending_approval' }, { status: 'approved' });
    return po;
  }

  static async receive(id: number, userId: number, organizationId: number) {
    const po = await PurchaseOrder.findOne({
      where: { id, organizationId },
      include: [{ association: 'items' }],
    });
    if (!po) throw new NotFoundError('Purchase Order');
    if (po.status !== 'approved') throw new BusinessRuleError('Only approved orders can be received');

    await po.update({ status: 'received', receivedAt: new Date() } as any);

    // Update inventory quantities
    const items = po.get('items') as any[];
    for (const item of items) {
      if (item.partId) {
        const part = await InventoryPart.findByPk(item.partId);
        if (part) {
          await part.update({ quantity: Number(part.quantity) + Number(item.quantityReceived) });
        }
      }
    }

    await AuditService.log(organizationId, userId, 'receive', 'PurchaseOrder', id, { status: 'approved' }, { status: 'received' });
    return po;
  }
}
