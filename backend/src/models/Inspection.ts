import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface InspectionAttributes {
  id: number;
  organizationId: number;
  assetId: number;
  title: string;
  type: 'scheduled' | 'ad_hoc' | 'safety' | 'equipment' | 'facility';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  scheduledDate: Date;
  completedDate: Date;
  inspectedBy: number;
  notes: string;
  result: 'pass' | 'fail' | 'conditional_pass';
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface InspectionCreationAttributes extends Optional<InspectionAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class Inspection extends Model<InspectionAttributes, InspectionCreationAttributes> implements InspectionAttributes {
  public id!: number;
  public organizationId!: number;
  public assetId!: number;
  public title!: string;
  public type!: 'scheduled' | 'ad_hoc' | 'safety' | 'equipment' | 'facility';
  public status!: 'pending' | 'in_progress' | 'completed' | 'failed';
  public scheduledDate!: Date;
  public completedDate!: Date;
  public inspectedBy!: number;
  public notes!: string;
  public result!: 'pass' | 'fail' | 'conditional_pass';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  static associate(models: any) {
    Inspection.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    Inspection.belongsTo(models.Asset, { foreignKey: 'assetId', as: 'asset' });
    Inspection.belongsTo(models.User, { foreignKey: 'inspectedBy', as: 'inspector' });
    Inspection.hasMany(models.InspectionResult, { foreignKey: 'inspectionId', as: 'results' });
  }
}

Inspection.init(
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
    assetId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'assets', key: 'id' },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('scheduled', 'ad_hoc', 'safety', 'equipment', 'facility'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'failed'),
      defaultValue: 'pending',
    },
    scheduledDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completedDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    inspectedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    result: {
      type: DataTypes.ENUM('pass', 'fail', 'conditional_pass'),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Inspection',
    tableName: 'inspections',
    paranoid: true,
  }
);

export default Inspection;
