import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface WorkOrderCommentAttributes {
  id: number;
  workOrderId: number;
  userId: number;
  comment: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WorkOrderCommentCreationAttributes extends Optional<WorkOrderCommentAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class WorkOrderComment extends Model<WorkOrderCommentAttributes, WorkOrderCommentCreationAttributes> implements WorkOrderCommentAttributes {
  public id!: number;
  public workOrderId!: number;
  public userId!: number;
  public comment!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    WorkOrderComment.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
    WorkOrderComment.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  }
}

WorkOrderComment.init(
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
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'WorkOrderComment',
    tableName: 'work_order_comments',
    timestamps: true,
  }
);

export default WorkOrderComment;
