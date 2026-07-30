import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface OrganizationAttributes {
  id: number;
  name: string;
  code: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  website: string;
  logo: string;
  taxId: string;
  currency: string;
  timezone: string;
  dateFormat: string;
  status: 'active' | 'inactive';
  settings: object;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface OrganizationCreationAttributes extends Optional<OrganizationAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class Organization extends Model<OrganizationAttributes, OrganizationCreationAttributes> implements OrganizationAttributes {
  public id!: number;
  public name!: string;
  public code!: string;
  public email!: string;
  public phone!: string;
  public address!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public postalCode!: string;
  public website!: string;
  public logo!: string;
  public taxId!: string;
  public currency!: string;
  public timezone!: string;
  public dateFormat!: string;
  public status!: 'active' | 'inactive';
  public settings!: object;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    Organization.hasMany(models.User, { foreignKey: 'organizationId', as: 'users' });
    Organization.hasMany(models.Location, { foreignKey: 'organizationId', as: 'locations' });
    Organization.hasMany(models.Asset, { foreignKey: 'organizationId', as: 'assets' });
    Organization.hasMany(models.Vendor, { foreignKey: 'organizationId', as: 'vendors' });
    Organization.hasMany(models.InventoryPart, { foreignKey: 'organizationId', as: 'inventoryParts' });
  }
}

Organization.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    country: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    postalCode: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    logo: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    taxId: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    currency: {
      type: DataTypes.STRING(10),
      defaultValue: 'USD',
    },
    timezone: {
      type: DataTypes.STRING(50),
      defaultValue: 'UTC',
    },
    dateFormat: {
      type: DataTypes.STRING(20),
      defaultValue: 'YYYY-MM-DD',
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active',
    },
    settings: {
      type: DataTypes.JSON,
      defaultValue: {},
    },
  },
  {
    sequelize,
    modelName: 'Organization',
    tableName: 'organizations',
    paranoid: true,
  }
);

export default Organization;
