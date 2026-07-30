import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface PurchaseOrderItemAttributes {
  id: number;
  purchaseOrderId: number;
  partId: number | null;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PurchaseOrderItemCreationAttributes extends Optional<PurchaseOrderItemAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class PurchaseOrderItem extends Model<PurchaseOrderItemAttributes, PurchaseOrderItemCreationAttributes> implements PurchaseOrderItemAttributes {
  public id!: number;
  public purchaseOrderId!: number;
  public partId!: number | null;
  public description!: string;
  public quantity!: number;
  public unitPrice!: number;
  public totalPrice!: number;
  public receivedQuantity!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    PurchaseOrderItem.belongsTo(models.PurchaseOrder, { foreignKey: 'purchaseOrderId', as: 'purchaseOrder' });
    PurchaseOrderItem.belongsTo(models.InventoryPart, { foreignKey: 'partId', as: 'part' });
  }
}

PurchaseOrderItem.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    purchaseOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'purchase_orders', key: 'id' },
    },
    partId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'inventory_parts', key: 'id' },
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    unitPrice: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    totalPrice: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    receivedQuantity: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'PurchaseOrderItem',
    tableName: 'purchase_order_items',
    timestamps: true,
  }
);

export default PurchaseOrderItem;
