import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface MaintenanceRequestAttributes {
  id: number;
  organizationId: number;
  assetId: number | null;
  locationId: number | null;
  requestNumber: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'converted' | 'cancelled' | 'closed';
  requestedBy: number;
  assignedTo: number | null;
  approvedBy: number | null;
  approvedAt: Date;
  rejectionReason: string;
  workOrderId: number | null;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface MaintenanceRequestCreationAttributes extends Optional<MaintenanceRequestAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class MaintenanceRequest extends Model<MaintenanceRequestAttributes, MaintenanceRequestCreationAttributes> implements MaintenanceRequestAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number | null;
  public locationId!: number | null;
  public requestNumber!: string;
  public title!: string;
  public description!: string;
  public category!: string;
  public priority!: 'low' | 'medium' | 'high' | 'emergency';
  public status!: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'converted' | 'cancelled' | 'closed';
  public requestedBy!: number;
  public assignedTo!: number | null;
  public approvedBy!: number | null;
  public approvedAt!: Date;
  public rejectionReason!: string;
  public workOrderId!: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    MaintenanceRequest.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    MaintenanceRequest.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    MaintenanceRequest.belongsTo(models.Location, { foreignKey: 'locationId', as: 'location' });
    MaintenanceRequest.belongsTo(models.User, { foreignKey: 'requestedBy', as: 'requester' });
    MaintenanceRequest.belongsTo(models.User, { foreignKey: 'assignedTo', as: 'assignee' });
    MaintenanceRequest.belongsTo(models.User, { foreignKey: 'approvedBy', as: 'approver' });
    MaintenanceRequest.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
  }
}

MaintenanceRequest.init(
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
    assetId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'assets', key: 'id' },
    },
    locationId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'locations', key: 'id' },
    },
    requestNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'emergency'),
      defaultValue: 'medium',
    },
    status: {
      type: DataTypes.ENUM('submitted', 'under_review', 'approved', 'rejected', 'converted', 'cancelled', 'closed'),
      defaultValue: 'submitted',
    },
    requestedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    assignedTo: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    approvedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rejectionReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'work_orders', key: 'id' },
    },
  },
  {
    sequelize,
    modelName: 'MaintenanceRequest',
    tableName: 'maintenance_requests',
    paranoid: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['status'] },
      { fields: ['requestNumber'] },
    ],
  }
);

export default MaintenanceRequest;
