import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface WorkOrderAttributes {
  id: number;
  organizationId: number;
  assetId: number | null;
  locationId: number | null;
  maintenanceRequestId: number | null;
  preventiveScheduleId: number | null;
  workOrderNumber: string;
  title: string;
  description: string;
  maintenanceType: 'corrective' | 'preventive' | 'predictive' | 'emergency' | 'improvement';
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'draft' | 'submitted' | 'pending_approval' | 'approved' | 'assigned' | 'scheduled' | 'in_progress' | 'on_hold' | 'completed' | 'pending_verification' | 'closed' | 'cancelled';
  assignedTo: number | null;
  assignedTeam: string;
  supervisorId: number | null;
  createdBy: number;
  scheduledStart: Date;
  scheduledEnd: Date;
  actualStart: Date;
  actualEnd: Date;
  estimatedLabor: number;
  actualLabor: number;
  estimatedCost: number;
  actualCost: number;
  downtime: number;
  rootCause: string;
  diagnosis: string;
  resolution: string;
  completionNotes: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface WorkOrderCreationAttributes extends Optional<WorkOrderAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class WorkOrder extends Model<WorkOrderAttributes, WorkOrderCreationAttributes> implements WorkOrderAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number | null;
  public locationId!: number | null;
  public maintenanceRequestId!: number | null;
  public preventiveScheduleId!: number | null;
  public workOrderNumber!: string;
  public title!: string;
  public description!: string;
  public maintenanceType!: 'corrective' | 'preventive' | 'predictive' | 'emergency' | 'improvement';
  public priority!: 'low' | 'medium' | 'high' | 'emergency';
  public status!: 'draft' | 'submitted' | 'pending_approval' | 'approved' | 'assigned' | 'scheduled' | 'in_progress' | 'on_hold' | 'completed' | 'pending_verification' | 'closed' | 'cancelled';
  public assignedTo!: number | null;
  public assignedTeam!: string;
  public supervisorId!: number | null;
  public createdBy!: number;
  public scheduledStart!: Date;
  public scheduledEnd!: Date;
  public actualStart!: Date;
  public actualEnd!: Date;
  public estimatedLabor!: number;
  public actualLabor!: number;
  public estimatedCost!: number;
  public actualCost!: number;
  public downtime!: number;
  public rootCause!: string;
  public diagnosis!: string;
  public resolution!: string;
  public completionNotes!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    WorkOrder.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    WorkOrder.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    WorkOrder.belongsTo(models.Location, { foreignKey: 'locationId', as: 'location' });
    WorkOrder.belongsTo(models.MaintenanceRequest, { foreignKey: 'maintenanceRequestId', as: 'maintenanceRequest' });
    WorkOrder.belongsTo(models.PreventiveSchedule, { foreignKey: 'preventiveScheduleId', as: 'preventiveSchedule' });
    WorkOrder.belongsTo(models.User, { foreignKey: 'assignedTo', as: 'assignee' });
    WorkOrder.belongsTo(models.User, { foreignKey: 'supervisorId', as: 'supervisor' });
    WorkOrder.belongsTo(models.User, { foreignKey: 'createdBy', as: 'creator' });
    WorkOrder.hasMany(models.WorkOrderTask, { foreignKey: 'workOrderId', as: 'tasks' });
    WorkOrder.hasMany(models.WorkOrderComment, { foreignKey: 'workOrderId', as: 'comments' });
    WorkOrder.hasMany(models.WorkOrderAttachment, { foreignKey: 'workOrderId', as: 'attachments' });
    WorkOrder.hasMany(models.WorkOrderPart, { foreignKey: 'workOrderId', as: 'parts' });
    WorkOrder.hasMany(models.MaintenanceCost, { foreignKey: 'workOrderId', as: 'costs' });
    WorkOrder.hasMany(models.DowntimeRecord, { foreignKey: 'workOrderId', as: 'downtimeRecords' });
  }
}

WorkOrder.init(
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
    maintenanceRequestId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'maintenance_requests', key: 'id' },
    },
    preventiveScheduleId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'preventive_schedules', key: 'id' },
    },
    workOrderNumber: {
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
    maintenanceType: {
      type: DataTypes.ENUM('corrective', 'preventive', 'predictive', 'emergency', 'improvement'),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'emergency'),
      defaultValue: 'medium',
    },
    status: {
      type: DataTypes.ENUM('draft', 'submitted', 'pending_approval', 'approved', 'assigned', 'scheduled', 'in_progress', 'on_hold', 'completed', 'pending_verification', 'closed', 'cancelled'),
      defaultValue: 'draft',
    },
    assignedTo: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    assignedTeam: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    supervisorId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    createdBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    scheduledStart: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    scheduledEnd: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    actualStart: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    actualEnd: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    estimatedLabor: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    actualLabor: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    estimatedCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    actualCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    downtime: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      comment: 'Downtime in minutes',
    },
    rootCause: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    diagnosis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    resolution: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    completionNotes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'WorkOrder',
    tableName: 'work_orders',
    paranoid: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['assetId'] },
      { fields: ['assignedTo'] },
      { fields: ['status'] },
      { fields: ['workOrderNumber'] },
    ],
  }
);

export default WorkOrder;
