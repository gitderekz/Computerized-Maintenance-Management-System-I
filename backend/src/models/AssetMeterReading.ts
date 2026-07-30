import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface AssetMeterReadingAttributes {
  id: number;
  assetId: number;
  meterType: string;
  reading: number;
  readingDate: Date;
  notes: string;
  recordedBy: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AssetMeterReadingCreationAttributes extends Optional<AssetMeterReadingAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class AssetMeterReading extends Model<AssetMeterReadingAttributes, AssetMeterReadingCreationAttributes> implements AssetMeterReadingAttributes {
  public id!: number;
  public assetId!: number;
  public meterType!: string;
  public reading!: number;
  public readingDate!: Date;
  public notes!: string;
  public recordedBy!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    AssetMeterReading.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    AssetMeterReading.belongsTo(models.User, { foreignKey: 'recordedBy', as: 'recorder' });
  }
}

AssetMeterReading.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    assetId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'assets', key: 'id' },
    },
    meterType: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    reading: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    readingDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    recordedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
  },
  {
    sequelize,
    modelName: 'AssetMeterReading',
    tableName: 'asset_meter_readings',
    timestamps: true,
  }
);

export default AssetMeterReading;
