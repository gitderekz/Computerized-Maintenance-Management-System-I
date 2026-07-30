import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface AuditLogAttributes {
  id: number;
  organizationId: number;
  userId: number | null;
  action: string;
  entity: string;
  entityId: number | null;
  oldValues: object;
  newValues: object;
  ipAddress: string;
  userAgent: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AuditLogCreationAttributes extends Optional<AuditLogAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class AuditLog extends Model<AuditLogAttributes, AuditLogCreationAttributes> implements AuditLogAttributes {
  public id!: number;
  public organizationId!: number;
  public userId!: number | null;
  public action!: string;
  public entity!: string;
  public entityId!: number | null;
  public oldValues!: object;
  public newValues!: object;
  public ipAddress!: string;
  public userAgent!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    AuditLog.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    AuditLog.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  }
}

AuditLog.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    organizationId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'organizations', key: 'id' },
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    action: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    entity: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    oldValues: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    newValues: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'AuditLog',
    tableName: 'audit_logs',
    timestamps: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['entity', 'entityId'] },
      { fields: ['action'] },
      { fields: ['createdAt'] },
    ],
  }
);

export default AuditLog;
