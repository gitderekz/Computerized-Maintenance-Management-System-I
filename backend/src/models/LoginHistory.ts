import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface LoginHistoryAttributes {
  id: number;
  userId: number;
  ipAddress: string;
  userAgent: string;
  loginAt: Date;
  success: boolean;
  failureReason: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface LoginHistoryCreationAttributes extends Optional<LoginHistoryAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class LoginHistory extends Model<LoginHistoryAttributes, LoginHistoryCreationAttributes> implements LoginHistoryAttributes {
  public id!: number;
  public userId!: number;
  public ipAddress!: string;
  public userAgent!: string;
  public loginAt!: Date;
  public success!: boolean;
  public failureReason!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    LoginHistory.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  }
}

LoginHistory.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    ipAddress: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    loginAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    success: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    failureReason: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'LoginHistory',
    tableName: 'login_history',
    timestamps: true,
  }
);

export default LoginHistory;
