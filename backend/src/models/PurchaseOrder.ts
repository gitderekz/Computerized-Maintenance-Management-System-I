import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface PurchaseOrderAttributes {
  id: number;
  organizationId: number;
  vendorId: number | null;
  orderNumber: string;
  title: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'ordered' | 'partially_received' | 'received' | 'cancelled';
  totalAmount: number;
  requestedBy: number;
  approvedBy: number | null;
  approvedAt: Date;
  notes: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface PurchaseOrderCreationAttributes extends Optional<PurchaseOrderAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class PurchaseOrder extends Model<PurchaseOrderAttributes, PurchaseOrderCreationAttributes> implements PurchaseOrderAttributes {
  public id!: number;
  public organizationId!: number;
  public vendorId!: number | null;
  public orderNumber!: string;
  public title!: string;
  public status!: 'draft' | 'pending_approval' | 'approved' | 'ordered' | 'partially_received' | 'received' | 'cancelled';
  public totalAmount!: number;
  public requestedBy!: number;
  public approvedBy!: number | null;
  public approvedAt!: Date;
  public notes!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    PurchaseOrder.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    PurchaseOrder.belongsTo(models.Vendor, { foreignKey: 'vendorId', as: 'vendor' });
    PurchaseOrder.belongsTo(models.User, { foreignKey: 'requestedBy', as: 'requester' });
    PurchaseOrder.belongsTo(models.User, { foreignKey: 'approvedBy', as: 'approver' });
    PurchaseOrder.hasMany(models.PurchaseOrderItem, { foreignKey: 'purchaseOrderId', as: 'items' });
  }
}

PurchaseOrder.init(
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
    vendorId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'vendors', key: 'id' },
    },
    orderNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('draft', 'pending_approval', 'approved', 'ordered', 'partially_received', 'received', 'cancelled'),
      defaultValue: 'draft',
    },
    totalAmount: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    requestedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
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
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PurchaseOrder',
    tableName: 'purchase_orders',
    paranoid: true,
  }
);

export default PurchaseOrder;
