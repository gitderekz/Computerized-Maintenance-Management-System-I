import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface InspectionResultAttributes {
  id: number;
  inspectionId: number;
  checklistItem: string;
  result: string;
  value: string;
  notes: string;
  passed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface InspectionResultCreationAttributes extends Optional<InspectionResultAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class InspectionResult extends Model<InspectionResultAttributes, InspectionResultCreationAttributes> implements InspectionResultAttributes {
  public id!: number;
  public inspectionId!: number;
  public checklistItem!: string;
  public result!: string;
  public value!: string;
  public notes!: string;
  public passed!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    InspectionResult.belongsTo(models.Inspection, { foreignKey: 'inspectionId', as: 'inspection' });
  }
}

InspectionResult.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    inspectionId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'inspections', key: 'id' },
    },
    checklistItem: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    result: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    value: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    passed: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: 'InspectionResult',
    tableName: 'inspection_results',
    timestamps: true,
  }
);

export default InspectionResult;
