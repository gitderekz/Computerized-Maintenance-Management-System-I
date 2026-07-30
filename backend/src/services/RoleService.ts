import { Role, Permission, RolePermission } from '../models';
import { NotFoundError, BusinessRuleError } from '../utils/errors';
import { AuditService } from './AuditService';

export class RoleService {
  static async findAll(organizationId: number) {
    const roles = await Role.findAll({
      include: [
        { model: Permission, as: 'permissions', through: { attributes: [] } },
      ],
      order: [['name', 'ASC']],
    });
    return roles;
  }

  static async findById(id: number) {
    const role = await Role.findByPk(id, {
      include: [
        { model: Permission, as: 'permissions', through: { attributes: [] } },
      ],
    });
    if (!role) throw new NotFoundError('Role');
    return role;
  }

  static async create(data: any, userId: number, organizationId: number) {
    const { permissions, ...roleData } = data;

    const existingRole = await Role.findOne({ where: { slug: data.slug } });
    if (existingRole) throw new BusinessRuleError('Role slug already exists');

    const role = await Role.create(roleData);

    if (permissions && permissions.length > 0) {
      const permRecords = await Permission.findAll({ where: { id: permissions } });
      await (role as any).setPermissions(permRecords);
    }

    await AuditService.log(organizationId, userId, 'create', 'Role', role.id, null, data);
    return this.findById(role.id);
  }

  static async update(id: number, data: any, userId: number, organizationId: number) {
    const role = await Role.findByPk(id);
    if (!role) throw new NotFoundError('Role');
    if (role.isSystem) throw new BusinessRuleError('Cannot modify system roles');

    const { permissions, ...roleData } = data;
    const oldValues = role.toJSON();
    await role.update(roleData);

    if (permissions) {
      const permRecords = await Permission.findAll({ where: { id: permissions } });
      await (role as any).setPermissions(permRecords);
    }

    await AuditService.log(organizationId, userId, 'update', 'Role', id, oldValues, data);
    return this.findById(role.id);
  }

  static async delete(id: number, userId: number, organizationId: number) {
    const role = await Role.findByPk(id);
    if (!role) throw new NotFoundError('Role');
    if (role.isSystem) throw new BusinessRuleError('Cannot delete system roles');

    await AuditService.log(organizationId, userId, 'delete', 'Role', id, role.toJSON(), null);
    await role.destroy();
    return { message: 'Role deleted successfully' };
  }

  static async getAllPermissions() {
    const permissions = await Permission.findAll({
      order: [['group', 'ASC'], ['name', 'ASC']],
    });

    // Group by category
    const grouped: any = {};
    for (const perm of permissions) {
      const group = perm.get('group') as string;
      if (!grouped[group]) grouped[group] = [];
      grouped[group].push(perm);
    }

    return grouped;
  }
}
