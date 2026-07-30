import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface AssetDocumentAttributes {
  id: number;
  assetId: number;
  name: string;
  type: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  description: string;
  uploadedBy: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AssetDocumentCreationAttributes extends Optional<AssetDocumentAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class AssetDocument extends Model<AssetDocumentAttributes, AssetDocumentCreationAttributes> implements AssetDocumentAttributes {
  public id!: number;
  public assetId!: number;
  public name!: string;
  public type!: string;
  public filePath!: string;
  public fileSize!: number;
  public mimeType!: string;
  public description!: string;
  public uploadedBy!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    AssetDocument.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    AssetDocument.belongsTo(models.User, { foreignKey: 'uploadedBy', as: 'uploader' });
  }
}

AssetDocument.init(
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
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    filePath: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    fileSize: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    mimeType: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    uploadedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
  },
  {
    sequelize,
    modelName: 'AssetDocument',
    tableName: 'asset_documents',
    timestamps: true,
  }
);

export default AssetDocument;
