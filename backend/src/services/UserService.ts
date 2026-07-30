import { User, Role, UserRole } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { paginateResponse } from '../utils/helpers';
import { AuditService } from './AuditService';
import { Op } from 'sequelize';

export class UserService {
  static async findAll(organizationId: number, query: any) {
    const { page = 1, limit = 20, search, isActive, roleId, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
    const where: any = { organizationId };

    if (search) {
      where[Op.or] = [
        { firstName: { [Op.like]: `%${search}%` } },
        { lastName: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }
    if (isActive !== undefined) where.isActive = isActive === 'true';

    const { rows, count } = await User.findAndCountAll({
      where,
      include: [
        { model: Role, as: 'roles', through: { attributes: [] }, attributes: ['id', 'name', 'slug'] },
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    return paginateResponse(rows, count, parseInt(page), parseInt(limit));
  }

  static async findById(id: number, organizationId: number) {
    const user = await User.findOne({
      where: { id, organizationId },
      include: [
        { model: Role, as: 'roles', through: { attributes: [] } },
      ],
    });
    if (!user) throw new NotFoundError('User');
    return user.toSafeJSON();
  }

  static async create(data: any, userId: number, organizationId: number) {
    const { roles, ...userData } = data;

    const existingUser = await User.findOne({ where: { email: data.email } });
    if (existingUser) throw new BusinessRuleError('Email already in use');

    const user = await User.create({
      ...userData,
      organizationId,
      password: data.password || 'Temp@123',
    });

    if (roles && roles.length > 0) {
      const roleRecords = await Role.findAll({ where: { id: roles } });
      await (user as any).setRoles(roleRecords);
    }

    await AuditService.log(organizationId, userId, 'create', 'User', user.id, null, data);
    return this.findById(user.id, organizationId);
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const user = await User.findOne({ where: { id, organizationId } });
    if (!user) throw new NotFoundError('User');

    const { roles, ...userData } = data;
    const oldValues = user.toJSON();
    await user.update(userData);

    if (roles) {
      const roleRecords = await Role.findAll({ where: { id: roles } });
      await (user as any).setRoles(roleRecords);
    }

    await AuditService.log(organizationId, userId, 'update', 'User', id, oldValues, data);
    return this.findById(user.id, organizationId);
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const user = await User.findOne({ where: { id, organizationId } });
    if (!user) throw new NotFoundError('User');
    if (user.id === userId) throw new BusinessRuleError('Cannot delete yourself');

    await AuditService.log(organizationId, userId, 'delete', 'User', id, user.toJSON(), null);
    await user.destroy();
    return { message: 'User deleted successfully' };
  }

  static async toggleActive(id: number, userId: number, organizationId: number) {
    const user = await User.findOne({ where: { id, organizationId } });
    if (!user) throw new NotFoundError('User');
    if (user.id === userId) throw new BusinessRuleError('Cannot deactivate yourself');

    await user.update({ isActive: !user.isActive });
    return this.findById(user.id, organizationId);
  }
}
