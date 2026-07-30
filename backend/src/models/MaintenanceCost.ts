import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface MaintenanceCostAttributes {
  id: number;
  organizationId: number;
  assetId: number | null;
  workOrderId: number | null;
  type: 'labor' | 'parts' | 'external_service' | 'transportation' | 'other';
  description: string;
  amount: number;
  date: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MaintenanceCostCreationAttributes extends Optional<MaintenanceCostAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class MaintenanceCost extends Model<MaintenanceCostAttributes, MaintenanceCostCreationAttributes> implements MaintenanceCostAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number | null;
  public workOrderId!: number | null;
  public type!: 'labor' | 'parts' | 'external_service' | 'transportation' | 'other';
  public description!: string;
  public amount!: number;
  public date!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    MaintenanceCost.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    MaintenanceCost.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    MaintenanceCost.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
  }
}

MaintenanceCost.init(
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
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'work_orders', key: 'id' },
    },
    type: {
      type: DataTypes.ENUM('labor', 'parts', 'external_service', 'transportation', 'other'),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'MaintenanceCost',
    tableName: 'maintenance_costs',
    timestamps: true,
  }
);

export default MaintenanceCost;
