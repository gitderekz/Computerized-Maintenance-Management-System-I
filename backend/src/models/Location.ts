import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface LocationAttributes {
  id: number;
  organizationId: number;
  parentId: number | null;
  name: string;
  code: string;
  type: 'site' | 'building' | 'floor' | 'room' | 'area' | 'warehouse' | 'other';
  description: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  status: 'active' | 'inactive';
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface LocationCreationAttributes extends Optional<LocationAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class Location extends Model<LocationAttributes, LocationCreationAttributes> implements LocationAttributes {
  public id!: number;
  public organizationId!: number;
  public parentId!: number | null;
  public name!: string;
  public code!: string;
  public type!: 'site' | 'building' | 'floor' | 'room' | 'area' | 'warehouse' | 'other';
  public description!: string;
  public address!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public postalCode!: string;
  public latitude!: number;
  public longitude!: number;
  public status!: 'active' | 'inactive';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    Location.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    Location.belongsTo(models.Location, { foreignKey: 'parentId', as: 'parent' });
    Location.hasMany(models.Location, { foreignKey: 'parentId', as: 'children' });
    Location.hasMany(models.Asset, { foreignKey: 'locationId', as: 'assets' });
  }
}

Location.init(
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
    parentId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'locations', key: 'id' },
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('site', 'building', 'floor', 'room', 'area', 'warehouse', 'other'),
      allowNull: false,
      defaultValue: 'other',
    },
    description: {
      type: DataTypes.TEXT,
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
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active',
    },
  },
  {
    sequelize,
    modelName: 'Location',
    tableName: 'locations',
    paranoid: true,
  }
);

export default Location;
