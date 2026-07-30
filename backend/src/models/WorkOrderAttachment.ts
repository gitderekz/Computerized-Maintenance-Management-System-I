import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface WorkOrderAttachmentAttributes {
  id: number;
  workOrderId: number;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  uploadedBy: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WorkOrderAttachmentCreationAttributes extends Optional<WorkOrderAttachmentAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class WorkOrderAttachment extends Model<WorkOrderAttachmentAttributes, WorkOrderAttachmentCreationAttributes> implements WorkOrderAttachmentAttributes {
  public id!: number;
  public workOrderId!: number;
  public fileName!: string;
  public filePath!: string;
  public fileSize!: number;
  public mimeType!: string;
  public uploadedBy!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    WorkOrderAttachment.belongsTo(models.WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });
    WorkOrderAttachment.belongsTo(models.User, { foreignKey: 'uploadedBy', as: 'uploader' });
  }
}

WorkOrderAttachment.init(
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
    fileName: {
      type: DataTypes.STRING(255),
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
    uploadedBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
  },
  {
    sequelize,
    modelName: 'WorkOrderAttachment',
    tableName: 'work_order_attachments',
    timestamps: true,
  }
);

export default WorkOrderAttachment;
