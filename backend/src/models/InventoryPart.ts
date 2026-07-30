import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface InventoryPartAttributes {
  id: number;
  organizationId: number;
  partNumber: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  manufacturer: string;
  unit: string;
  quantity: number;
  minimumStock: number;
  maximumStock: number;
  reorderLevel: number;
  unitCost: number;
  storageLocation: string;
  supplier: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface InventoryPartCreationAttributes extends Optional<InventoryPartAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class InventoryPart extends Model<InventoryPartAttributes, InventoryPartCreationAttributes> implements InventoryPartAttributes {
  public id!: number;
  public organizationId!: number;
  public partNumber!: string;
  public sku!: string;
  public name!: string;
  public description!: string;
  public category!: string;
  public manufacturer!: string;
  public unit!: string;
  public quantity!: number;
  public minimumStock!: number;
  public maximumStock!: number;
  public reorderLevel!: number;
  public unitCost!: number;
  public storageLocation!: string;
  public supplier!: string;
  public image!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    InventoryPart.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    InventoryPart.hasMany(models.InventoryTransaction, { foreignKey: 'partId', as: 'transactions' });
    InventoryPart.hasMany(models.WorkOrderPart, { foreignKey: 'partId', as: 'workOrderParts' });
  }
}

InventoryPart.init(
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
    partNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    sku: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    name: {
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
    manufacturer: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    unit: {
      type: DataTypes.STRING(50),
      defaultValue: 'piece',
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    minimumStock: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    maximumStock: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    reorderLevel: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    unitCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    storageLocation: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    supplier: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'InventoryPart',
    tableName: 'inventory_parts',
    paranoid: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['partNumber'] },
      { fields: ['category'] },
    ],
  }
);

export default InventoryPart;
