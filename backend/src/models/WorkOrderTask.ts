import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface WorkOrderTaskAttributes {
  id: number;
  workOrderId: number;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'failed';
  assignedTo: number | null;
  estimatedHours: number;
  actualHours: number;
  notes: string;
  completedAt: Date;
  completedBy: number | null;
  sortOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WorkOrderTaskCreationAttributes extends Optional<WorkOrderTaskAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class WorkOrderTask extends Model<WorkOrderTaskAttributes, WorkOrderTaskCreationAttributes> implements WorkOrderTaskAttributes {
  public id!: number;
  public workOrderId!: number;
  public title!: string;
  public description!: string;
  public status!: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'failed';
  public assignedTo!: number | null;
  public estimatedHours!: number;
  public actualHours!: number;
  public notes!: string;
  public completedAt!: Date;
  public completedBy!: number | null;
  public sortOrder!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    WorkOrderTask.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
    WorkOrderTask.belongsTo(models.User, { foreignKey: 'assignedTo', as: 'assignee' });
    WorkOrderTask.belongsTo(models.User, { foreignKey: 'completedBy', as: 'completer' });
  }
}

WorkOrderTask.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    workOrderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'work_orders', key: 'id' },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'skipped', 'failed'),
      defaultValue: 'pending',
    },
    assignedTo: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    estimatedHours: {
      type: DataTypes.DECIMAL(8, 2),
      defaultValue: 0,
    },
    actualHours: {
      type: DataTypes.DECIMAL(8, 2),
      defaultValue: 0,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: { model: 'users', key: 'id' },
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'WorkOrderTask',
    tableName: 'work_order_tasks',
    timestamps: true,
  }
);

export default WorkOrderTask;
