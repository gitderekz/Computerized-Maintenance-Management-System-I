import sequelize from '../config/database';
import Organization from './Organization';
import User from './User';
import Role from './Role';
import Permission from './Permission';
import RolePermission from './RolePermission';
import UserRole from './UserRole';
import Location from './Location';
import Asset from './Asset';
import AssetDocument from './AssetDocument';
import MaintenanceRequest from './MaintenanceRequest';
import WorkOrder from './WorkOrder';
import WorkOrderTask from './WorkOrderTask';
import WorkOrderComment from './WorkOrderComment';
import WorkOrderAttachment from './WorkOrderAttachment';
import WorkOrderPart from './WorkOrderPart';
import PreventiveSchedule from './PreventiveSchedule';
import ChecklistItem from './ChecklistItem';
import Inspection from './Inspection';
import InspectionResult from './InspectionResult';
import InventoryPart from './InventoryPart';
import InventoryTransaction from './InventoryTransaction';
import Vendor from './Vendor';
import PurchaseOrder from './PurchaseOrder';
import PurchaseOrderItem from './PurchaseOrderItem';
import Notification from './Notification';
import AuditLog from './AuditLog';
import RefreshToken from './RefreshToken';
import LoginHistory from './LoginHistory';
import AssetMeterReading from './AssetMeterReading';
import MaintenanceCost from './MaintenanceCost';
import DowntimeRecord from './DowntimeRecord';

// Initialize all models
const models = {
  Organization,
  User,
  Role,
  Permission,
  RolePermission,
  UserRole,
  Location,
  Asset,
  AssetDocument,
  MaintenanceRequest,
  WorkOrder,
  WorkOrderTask,
  WorkOrderComment,
  WorkOrderAttachment,
  WorkOrderPart,
  PreventiveSchedule,
  ChecklistItem,
  Inspection,
  InspectionResult,
  InventoryPart,
  InventoryTransaction,
  Vendor,
  PurchaseOrder,
  PurchaseOrderItem,
  Notification,
  AuditLog,
  RefreshToken,
  LoginHistory,
  AssetMeterReading,
  MaintenanceCost,
  DowntimeRecord,
};

// Run associations
Object.values(models).forEach((model: any) => {
  if (model.associate) {
    model.associate(models);
  }
});

export {
  sequelize,
  Organization,
  User,
  Role,
  Permission,
  RolePermission,
  UserRole,
  Location,
  Asset,
  AssetDocument,
  MaintenanceRequest,
  WorkOrder,
  WorkOrderTask,
  WorkOrderComment,
  WorkOrderAttachment,
  WorkOrderPart,
  PreventiveSchedule,
  ChecklistItem,
  Inspection,
  InspectionResult,
  InventoryPart,
  InventoryTransaction,
  Vendor,
  PurchaseOrder,
  PurchaseOrderItem,
  Notification,
  AuditLog,
  RefreshToken,
  LoginHistory,
  AssetMeterReading,
  MaintenanceCost,
  DowntimeRecord,
};

export default models;
