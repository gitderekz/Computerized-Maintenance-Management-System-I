import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface DowntimeRecordAttributes {
  id: number;
  organizationId: number;
  assetId: number;
  workOrderId: number | null;
  startTime: Date;
  endTime: Date;
  duration: number;
  reason: string;
  rootCause: string;
  productionImpact: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface DowntimeRecordCreationAttributes extends Optional<DowntimeRecordAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class DowntimeRecord extends Model<DowntimeRecordAttributes, DowntimeRecordCreationAttributes> implements DowntimeRecordAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number;
  public workOrderId!: number | null;
  public startTime!: Date;
  public endTime!: Date;
  public duration!: number;
  public reason!: string;
  public rootCause!: string;
  public productionImpact!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    DowntimeRecord.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    DowntimeRecord.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    DowntimeRecord.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
  }
}

DowntimeRecord.init(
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
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'work_orders', key: 'id' },
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      comment: 'Duration in minutes',
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    rootCause: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    productionImpact: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'DowntimeRecord',
    tableName: 'downtime_records',
    timestamps: true,
  }
);

export default DowntimeRecord;
