import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ChecklistItemAttributes {
  id: number;
  scheduleId: number;
  title: string;
  type: 'boolean' | 'numeric' | 'text' | 'pass_fail';
  required: boolean;
  sortOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ChecklistItemCreationAttributes extends Optional<ChecklistItemAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class ChecklistItem extends Model<ChecklistItemAttributes, ChecklistItemCreationAttributes> implements ChecklistItemAttributes {
  public id!: number;
  public scheduleId!: number;
  public title!: string;
  public type!: 'boolean' | 'numeric' | 'text' | 'pass_fail';
  public required!: boolean;
  public sortOrder!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    ChecklistItem.belongsTo(models.PreventiveSchedule, { foreignKey: 'scheduleId', as: 'schedule' });
  }
}

ChecklistItem.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    scheduleId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'preventive_schedules', key: 'id' },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('boolean', 'numeric', 'text', 'pass_fail'),
      defaultValue: 'boolean',
    },
    required: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'ChecklistItem',
    tableName: 'checklist_items',
    timestamps: true,
  }
);

export default ChecklistItem;
