import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface VendorAttributes {
  id: number;
  organizationId: number;
  company: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  services: string;
  contractStart: Date;
  contractEnd: Date;
  rating: number;
  status: 'active' | 'inactive' | 'suspended';
  notes: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface VendorCreationAttributes extends Optional<VendorAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class Vendor extends Model<VendorAttributes, VendorCreationAttributes> implements VendorAttributes {
  public id!: number;
  public organizationId!: number;
  public company!: string;
  public contactPerson!: string;
  public phone!: string;
  public email!: string;
  public address!: string;
  public services!: string;
  public contractStart!: Date;
  public contractEnd!: Date;
  public rating!: number;
  public status!: 'active' | 'inactive' | 'suspended';
  public notes!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    Vendor.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    Vendor.hasMany(models.PurchaseOrder, { foreignKey: 'vendorId', as: 'purchaseOrders' });
  }
}

Vendor.init(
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
    company: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    contactPerson: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    services: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    contractStart: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    contractEnd: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    rating: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'suspended'),
      defaultValue: 'active',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Vendor',
    tableName: 'vendors',
    paranoid: true,
  }
);

export default Vendor;
