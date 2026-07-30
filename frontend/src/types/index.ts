export interface User {
  id: number;
  organizationId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  jobTitle?: string;
  department?: string;
  isActive: boolean;
  roles?: Role[];
  permissions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: number;
  name: string;
  slug: string;
  description?: string;
  isSystem: boolean;
  permissions?: Permission[];
}

export interface Permission {
  id: number;
  name: string;
  slug: string;
  module: string;
}

export interface Organization {
  id: number;
  name: string;
  slug: string;
  logo?: string;
  settings?: Record<string, any>;
}

export interface Asset {
  id: number;
  organizationId: number;
  locationId?: number;
  parentId?: number;
  assetTag: string;
  name: string;
  description?: string;
  category?: string;
  subcategory?: string;
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  status: 'operational' | 'under_maintenance' | 'out_of_service' | 'retired' | 'disposed';
  criticality: 'low' | 'medium' | 'high' | 'critical';
  location?: Location;
  parent?: Asset;
  children?: Asset[];
  workOrders?: WorkOrder[];
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: number;
  organizationId: number;
  parentId?: number;
  name: string;
  code: string;
  type: string;
  status: string;
  parent?: Location;
  children?: Location[];
  assets?: Asset[];
}

export interface WorkOrder {
  id: number;
  organizationId: number;
  assetId?: number;
  assignedTo?: number;
  createdBy: number;
  preventiveScheduleId?: number;
  workOrderNumber: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'draft' | 'submitted' | 'pending_approval' | 'approved' | 'assigned' | 'scheduled' | 'in_progress' | 'on_hold' | 'completed' | 'pending_verification' | 'closed' | 'cancelled';
  maintenanceType: 'corrective' | 'preventive' | 'predictive' | 'emergency' | 'improvement';
  asset?: Asset;
  assignee?: User;
  creator?: User;
  tasks?: WorkOrderTask[];
  comments?: WorkOrderComment[];
  parts?: WorkOrderPart[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrderTask {
  id: number;
  workOrderId: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  completedAt?: string;
  completedBy?: number;
  sortOrder: number;
}

export interface WorkOrderComment {
  id: number;
  workOrderId: number;
  userId: number;
  content: string;
  user?: User;
  createdAt: string;
}

export interface WorkOrderPart {
  id: number;
  workOrderId: number;
  partId: number;
  quantityUsed: number;
  part?: InventoryPart;
}

export interface MaintenanceRequest {
  id: number;
  organizationId: number;
  assetId?: number;
  requestNumber: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'converted' | 'cancelled' | 'closed';
  asset?: Asset;
  requester?: User;
  workOrder?: WorkOrder;
  createdAt: string;
}

export interface InventoryPart {
  id: number;
  organizationId: number;
  partNumber: string;
  sku?: string;
  name: string;
  description?: string;
  category?: string;
  manufacturer?: string;
  unit: string;
  quantity: number;
  minimumStock: number;
  maximumStock: number;
  reorderLevel: number;
  unitCost: number;
  storageLocation?: string;
  supplier?: string;
  transactions?: InventoryTransaction[];
  createdAt: string;
}

export interface InventoryTransaction {
  id: number;
  partId: number;
  type: 'receipt' | 'issue' | 'adjustment' | 'return';
  quantity: number;
  quantityBefore?: number;
  quantityAfter?: number;
  reference?: string;
  performedBy: number;
  createdAt: string;
}

export interface Vendor {
  id: number;
  organizationId: number;
  company: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  address?: string;
  services?: string;
  status: 'active' | 'inactive' | 'suspended';
  rating: number;
  purchaseOrders?: PurchaseOrder[];
  createdAt: string;
}

export interface PurchaseOrder {
  id: number;
  organizationId: number;
  vendorId: number;
  orderNumber: string;
  status: 'draft' | 'submitted' | 'approved' | 'received' | 'cancelled';
  vendor?: Vendor;
  items?: PurchaseOrderItem[];
  createdAt: string;
}

export interface PurchaseOrderItem {
  id: number;
  purchaseOrderId: number;
  partId?: number;
  description: string;
  quantity: number;
  unitPrice: number;
  quantityReceived: number;
  part?: InventoryPart;
}

export interface PreventiveSchedule {
  id: number;
  organizationId: number;
  assetId: number;
  title: string;
  description?: string;
  frequencyType: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'semi_annually' | 'annually' | 'meter_based' | 'hybrid';
  frequencyValue: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'inactive' | 'completed';
  nextDueDate?: string;
  asset?: Asset;
  checklistItems?: ChecklistItem[];
  createdAt: string;
}

export interface ChecklistItem {
  id: number;
  scheduleId: number;
  title: string;
  isRequired: boolean;
  sortOrder: number;
}

export interface Inspection {
  id: number;
  organizationId: number;
  assetId: number;
  title: string;
  type: 'scheduled' | 'ad_hoc' | 'safety' | 'equipment' | 'facility';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: 'pass' | 'fail' | 'conditional_pass';
  asset?: Asset;
  inspector?: User;
  results?: InspectionResult[];
  createdAt: string;
}

export interface InspectionResult {
  id: number;
  inspectionId: number;
  itemName: string;
  result: 'pass' | 'fail' | 'na';
  notes?: string;
}

export interface Notification {
  id: number;
  userId: number;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface DashboardStats {
  assets: { total: number; active: number; underMaintenance: number; down: number };
  workOrders: { total: number; draft: number; inProgress: number; completed: number; overdue: number };
  maintenanceRequests: { total: number; pending: number; approved: number; rejected: number };
  inventory: { total: number; lowStock: number; outOfStock: number };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  statusCode: number;
  errors?: { field: string; message: string }[];
}
