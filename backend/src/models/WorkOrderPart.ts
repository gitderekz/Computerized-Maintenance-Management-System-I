import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface WorkOrderPartAttributes {
  id: number;
  workOrderId: number;
  partId: number;
  quantity: number;
  unitCost: number;
  totalCost: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WorkOrderPartCreationAttributes extends Optional<WorkOrderPartAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class WorkOrderPart extends Model<WorkOrderPartAttributes, WorkOrderPartCreationAttributes> implements WorkOrderPartAttributes {
  public id!: number;
  public workOrderId!: number;
  public partId!: number;
  public quantity!: number;
  public unitCost!: number;
  public totalCost!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    WorkOrderPart.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
    WorkOrderPart.belongsTo(models.InventoryPart, { foreignKey: 'partId', as: 'part' });
  }
}

WorkOrderPart.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'work_orders', key: 'id' },
    },
    partId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'inventory_parts', key: 'id' },
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 1,
    },
    unitCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    totalCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'WorkOrderPart',
    tableName: 'work_order_parts',
    timestamps: true,
  }
);

export default WorkOrderPart;
