import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface PreventiveScheduleAttributes {
  id: number;
  organizationId: number;
  assetId: number;
  title: string;
  description: string;
  frequencyType: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'semi_annually' | 'annually' | 'meter_based' | 'hybrid';
  frequencyValue: number;
  frequencyUnit: 'days' | 'weeks' | 'months' | 'years' | 'hours' | 'km' | 'cycles';
  meterThreshold: number;
  meterType: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'inactive' | 'completed';
  lastGenerated: Date;
  nextDueDate: Date;
  assignedTeam: string;
  estimatedDuration: number;
  instructions: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface PreventiveScheduleCreationAttributes extends Optional<PreventiveScheduleAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class PreventiveSchedule extends Model<PreventiveScheduleAttributes, PreventiveScheduleCreationAttributes> implements PreventiveScheduleAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number;
  public title!: string;
  public description!: string;
  public frequencyType!: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'semi_annually' | 'annually' | 'meter_based' | 'hybrid';
  public frequencyValue!: number;
  public frequencyUnit!: 'days' | 'weeks' | 'months' | 'years' | 'hours' | 'km' | 'cycles';
  public meterThreshold!: number;
  public meterType!: string;
  public priority!: 'low' | 'medium' | 'high' | 'critical';
  public status!: 'active' | 'inactive' | 'completed';
  public lastGenerated!: Date;
  public nextDueDate!: Date;
  public assignedTeam!: string;
  public estimatedDuration!: number;
  public instructions!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    PreventiveSchedule.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    PreventiveSchedule.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    PreventiveSchedule.hasMany(models.ChecklistItem, { foreignKey: 'scheduleId', as: 'checklistItems' });
    PreventiveSchedule.hasMany(models.WorkOrder, { foreignKey: 'preventiveScheduleId', as: 'workOrders' });
  }
}

PreventiveSchedule.init(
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
      allowNull: false,
      references: { model: 'assets', key: 'id' },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    frequencyType: {
      type: DataTypes.ENUM('daily', 'weekly', 'monthly', 'quarterly', 'semi_annually', 'annually', 'meter_based', 'hybrid'),
      allowNull: false,
    },
    frequencyValue: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    frequencyUnit: {
      type: DataTypes.ENUM('days', 'weeks', 'months', 'years', 'hours', 'km', 'cycles'),
      allowNull: true,
    },
    meterThreshold: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    meterType: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'critical'),
      defaultValue: 'medium',
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'completed'),
      defaultValue: 'active',
    },
    lastGenerated: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    nextDueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    assignedTeam: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    estimatedDuration: {
      type: DataTypes.INTEGER,
      defaultValue: 60,
      comment: 'Estimated duration in minutes',
    },
    instructions: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PreventiveSchedule',
    tableName: 'preventive_schedules',
    paranoid: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['assetId'] },
      { fields: ['status'] },
      { fields: ['nextDueDate'] },
    ],
  }
);

export default PreventiveSchedule;
