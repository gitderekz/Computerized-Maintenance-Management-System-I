import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface AssetAttributes {
  id: number;
  organizationId: number;
  locationId: number | null;
  parentId: number | null;
  assetTag: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  barcode: string;
  qrCode: string;
  purchaseDate: Date;
  installationDate: Date;
  warrantyStart: Date;
  warrantyEnd: Date;
  supplier: string;
  purchaseCost: number;
  currentValue: number;
  expectedLife: number;
  status: 'operational' | 'under_maintenance' | 'out_of_service' | 'retired' | 'disposed';
  criticality: 'low' | 'medium' | 'high' | 'critical';
  notes: string;
  meterType: string;
  meterUnit: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface AssetCreationAttributes extends Optional<AssetAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class Asset extends Model<AssetAttributes, AssetCreationAttributes> implements AssetAttributes {
  public id!: number;
  public organizationId!: number;
  public locationId!: number | null;
  public parentId!: number | null;
  public assetTag!: string;
  public name!: string;
  public description!: string;
  public category!: string;
  public subcategory!: string;
  public manufacturer!: string;
  public model!: string;
  public serialNumber!: string;
  public barcode!: string;
  public qrCode!: string;
  public purchaseDate!: Date;
  public installationDate!: Date;
  public warrantyStart!: Date;
  public warrantyEnd!: Date;
  public supplier!: string;
  public purchaseCost!: number;
  public currentValue!: number;
  public expectedLife!: number;
  public status!: 'operational' | 'under_maintenance' | 'out_of_service' | 'retired' | 'disposed';
  public criticality!: 'low' | 'medium' | 'high' | 'critical';
  public notes!: string;
  public meterType!: string;
  public meterUnit!: string;
  public image!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    Asset.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    Asset.belongsTo(models.Location, { foreignKey: 'locationId', as: 'location' });
    Asset.belongsTo(models.Asset, { foreignKey: 'parentId', as: 'parent' });
    Asset.hasMany(models.Asset, { foreignKey: 'parentId', as: 'children' });
    Asset.hasMany(models.AssetDocument, { foreignKey: 'assetId', as: 'documents' });
    Asset.hasMany(models.WorkOrder, { foreignKey: 'assetId', as: 'workOrders' });
    Asset.hasMany(models.MaintenanceRequest, { foreignKey: 'assetId', as: 'maintenanceRequests' });
    Asset.hasMany(models.PreventiveSchedule, { foreignKey: 'assetId', as: 'preventiveSchedules' });
    Asset.hasMany(models.Inspection, { foreignKey: 'assetId', as: 'inspections' });
    Asset.hasMany(models.AssetMeterReading, { foreignKey: 'assetId', as: 'meterReadings' });
    Asset.hasMany(models.MaintenanceCost, { foreignKey: 'assetId', as: 'maintenanceCosts' });
    Asset.hasMany(models.DowntimeRecord, { foreignKey: 'assetId', as: 'downtimeRecords' });
  }
}

Asset.init(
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
    locationId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'locations', key: 'id' },
    },
    parentId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'assets', key: 'id' },
    },
    assetTag: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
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
    subcategory: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    manufacturer: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    model: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    serialNumber: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    barcode: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    qrCode: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    purchaseDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    installationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    warrantyStart: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    warrantyEnd: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    supplier: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    purchaseCost: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    currentValue: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    expectedLife: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Expected life in months',
    },
    status: {
      type: DataTypes.ENUM('operational', 'under_maintenance', 'out_of_service', 'retired', 'disposed'),
      defaultValue: 'operational',
    },
    criticality: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'critical'),
      defaultValue: 'medium',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    meterType: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    meterUnit: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Asset',
    tableName: 'assets',
    paranoid: true,
    indexes: [
      { fields: ['organizationId'] },
      { fields: ['locationId'] },
      { fields: ['category'] },
      { fields: ['status'] },
    ],
  }
);

export default Asset;
