import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import bcrypt from 'bcryptjs';

interface UserAttributes {
  id: number;
  organizationId: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  avatar: string;
  jobTitle: string;
  department: string;
  employeeId: string;
  skills: string[];
  certifications: string;
  isActive: boolean;
  emailVerifiedAt: Date;
  lastLoginAt: Date;
  notificationPreferences: object;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public organizationId!: number;
  public firstName!: string;
  public lastName!: string;
  public email!: string;
  public password!: string;
  public phone!: string;
  public avatar!: string;
  public jobTitle!: string;
  public department!: string;
  public employeeId!: string;
  public skills!: string[];
  public certifications!: string;
  public isActive!: boolean;
  public emailVerifiedAt!: Date;
  public lastLoginAt!: Date;
  public notificationPreferences!: object;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;

  // Virtual getters
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  toSafeJSON(): object {
    const values = this.toJSON() as any;
    delete values.password;
    return values;
  }

  static associate(models: any) {
    User.belongsTo(models.Organization, { foreignKey: 'organizationId', as: 'organization' });
    User.belongsToMany(models.Role, { through: models.UserRole, foreignKey: 'userId', as: 'roles' });
    User.hasMany(models.UserRole, { foreignKey: 'userId', as: 'userRoles' });
    User.hasMany(models.LoginHistory, { foreignKey: 'userId', as: 'loginHistory' });
    User.hasMany(models.RefreshToken, { foreignKey: 'userId', as: 'refreshTokens' });
    User.hasMany(models.Notification, { foreignKey: 'userId', as: 'notifications' });
    User.hasMany(models.AuditLog, { foreignKey: 'userId', as: 'auditLogs' });
    User.hasMany(models.WorkOrder, { foreignKey: 'assignedTo', as: 'assignedWorkOrders' });
    User.hasMany(models.WorkOrder, { foreignKey: 'createdBy', as: 'createdWorkOrders' });
    User.hasMany(models.MaintenanceRequest, { foreignKey: 'requestedBy', as: 'maintenanceRequests' });
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    organizationId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: 'organizations',
        key: 'id',
      },
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    avatar: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    jobTitle: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    department: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    employeeId: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    skills: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    certifications: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    emailVerifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    lastLoginAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    notificationPreferences: {
      type: DataTypes.JSON,
      defaultValue: {},
    },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    paranoid: true,
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(12);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(12);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
    },
    defaultScope: {
      attributes: { exclude: ['password'] },
    },
    scopes: {
      withPassword: {
        attributes: { include: ['password'] },
      },
    },
  }
);

export default User;
