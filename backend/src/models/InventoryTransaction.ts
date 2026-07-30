import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface InventoryTransactionAttributes {
  id: number;
  partId: number;
  type: 'received' | 'issued' | 'returned' | 'transferred' | 'adjusted' | 'consumed' | 'damaged' | 'expired';
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  reference: string;
  referenceId: number;
  workOrderId: number | null;
  userId: number;
  notes: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface InventoryTransactionCreationAttributes extends Optional<InventoryTransactionAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class InventoryTransaction extends Model<InventoryTransactionAttributes, InventoryTransactionCreationAttributes> implements InventoryTransactionAttributes {
  public id!: number;
  public partId!: number;
  public type!: 'received' | 'issued' | 'returned' | 'transferred' | 'adjusted' | 'consumed' | 'damaged' | 'expired';
  public quantity!: number;
  public previousQuantity!: number;
  public newQuantity!: number;
  public reference!: string;
  public referenceId!: number;
  public workOrderId!: number | null;
  public userId!: number;
  public notes!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    InventoryTransaction.belongsTo(models.InventoryPart, { foreignKey: 'partId', as: 'part' });
    InventoryTransaction.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    InventoryTransaction.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
  }
}

InventoryTransaction.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    partId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'inventory_parts', key: 'id' },
    },
    type: {
      type: DataTypes.ENUM('received', 'issued', 'returned', 'transferred', 'adjusted', 'consumed', 'damaged', 'expired'),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    previousQuantity: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    newQuantity: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    reference: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    referenceId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'work_orders', key: 'id' },
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'InventoryTransaction',
    tableName: 'inventory_transactions',
    timestamps: true,
    indexes: [
      { fields: ['partId'] },
      { fields: ['type'] },
      { fields: ['workOrderId'] },
    ],
  }
);

export default InventoryTransaction;
