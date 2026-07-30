'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const passwordHash = await bcrypt.hash('Admin@123', 10);

    // Default Organization
    await queryInterface.bulkInsert('organizations', [{
      id: 1,
      name: 'Default Organization',
      code: 'DEFAULT',
      email: 'admin@cmms.com',
      phone: '+1234567890',
      currency: 'USD',
      timezone: 'UTC',
      dateFormat: 'YYYY-MM-DD',
      status: 'active',
      settings: JSON.stringify({}),
      createdAt: now,
      updatedAt: now
    }]);

    // Default Roles
    await queryInterface.bulkInsert('roles', [
      { id: 1, name: 'Super Admin', slug: 'super_admin', description: 'Full system access', isSystem: true, createdAt: now, updatedAt: now },
      { id: 2, name: 'Admin', slug: 'admin', description: 'Organization administrator', isSystem: true, createdAt: now, updatedAt: now },
      { id: 3, name: 'Manager', slug: 'manager', description: 'Maintenance manager', isSystem: true, createdAt: now, updatedAt: now },
      { id: 4, name: 'Technician', slug: 'technician', description: 'Maintenance technician', isSystem: true, createdAt: now, updatedAt: now },
      { id: 5, name: 'Operator', slug: 'operator', description: 'Equipment operator', isSystem: true, createdAt: now, updatedAt: now },
      { id: 6, name: 'Viewer', slug: 'viewer', description: 'Read-only access', isSystem: true, createdAt: now, updatedAt: now }
    ]);

    // Default Permissions
    const permissions = [
      // Asset Management
      { name: 'View Assets', slug: 'assets.view', group: 'Assets', description: 'View asset list and details' },
      { name: 'Create Assets', slug: 'assets.create', group: 'Assets', description: 'Create new assets' },
      { name: 'Edit Assets', slug: 'assets.edit', group: 'Assets', description: 'Edit existing assets' },
      { name: 'Delete Assets', slug: 'assets.delete', group: 'Assets', description: 'Delete assets' },
      // Work Orders
      { name: 'View Work Orders', slug: 'work_orders.view', group: 'Work Orders', description: 'View work orders' },
      { name: 'Create Work Orders', slug: 'work_orders.create', group: 'Work Orders', description: 'Create work orders' },
      { name: 'Edit Work Orders', slug: 'work_orders.edit', group: 'Work Orders', description: 'Edit work orders' },
      { name: 'Delete Work Orders', slug: 'work_orders.delete', group: 'Work Orders', description: 'Delete work orders' },
      { name: 'Assign Work Orders', slug: 'work_orders.assign', group: 'Work Orders', description: 'Assign work orders to users' },
      { name: 'Complete Work Orders', slug: 'work_orders.complete', group: 'Work Orders', description: 'Mark work orders as complete' },
      // Maintenance Requests
      { name: 'View Requests', slug: 'requests.view', group: 'Maintenance Requests', description: 'View maintenance requests' },
      { name: 'Create Requests', slug: 'requests.create', group: 'Maintenance Requests', description: 'Create maintenance requests' },
      { name: 'Approve Requests', slug: 'requests.approve', group: 'Maintenance Requests', description: 'Approve/reject requests' },
      // Inventory
      { name: 'View Inventory', slug: 'inventory.view', group: 'Inventory', description: 'View inventory parts' },
      { name: 'Manage Inventory', slug: 'inventory.manage', group: 'Inventory', description: 'Create/edit/delete parts' },
      { name: 'Adjust Inventory', slug: 'inventory.adjust', group: 'Inventory', description: 'Adjust stock levels' },
      // Locations
      { name: 'View Locations', slug: 'locations.view', group: 'Locations', description: 'View locations' },
      { name: 'Manage Locations', slug: 'locations.manage', group: 'Locations', description: 'Create/edit/delete locations' },
      // Preventive Maintenance
      { name: 'View PM Schedules', slug: 'pm.view', group: 'Preventive Maintenance', description: 'View PM schedules' },
      { name: 'Manage PM Schedules', slug: 'pm.manage', group: 'Preventive Maintenance', description: 'Create/edit/delete PM schedules' },
      // Users & Roles
      { name: 'View Users', slug: 'users.view', group: 'Users', description: 'View users' },
      { name: 'Manage Users', slug: 'users.manage', group: 'Users', description: 'Create/edit/delete users' },
      { name: 'Manage Roles', slug: 'roles.manage', group: 'Users', description: 'Manage roles and permissions' },
      // Reports
      { name: 'View Reports', slug: 'reports.view', group: 'Reports', description: 'View reports' },
      { name: 'Export Reports', slug: 'reports.export', group: 'Reports', description: 'Export reports' },
      // Vendors & Purchasing
      { name: 'View Vendors', slug: 'vendors.view', group: 'Vendors', description: 'View vendors' },
      { name: 'Manage Vendors', slug: 'vendors.manage', group: 'Vendors', description: 'Manage vendors' },
      { name: 'Manage Purchase Orders', slug: 'purchase_orders.manage', group: 'Vendors', description: 'Manage purchase orders' },
      // Settings
      { name: 'Manage Settings', slug: 'settings.manage', group: 'Settings', description: 'Manage system settings' },
      { name: 'View Audit Logs', slug: 'audit.view', group: 'Settings', description: 'View audit logs' }
    ];

    await queryInterface.bulkInsert('permissions', permissions.map((p, i) => ({
      id: i + 1, ...p, createdAt: now, updatedAt: now
    })));

    // Assign all permissions to Super Admin role
    const rolePerms = [];
    for (let i = 1; i <= permissions.length; i++) {
      rolePerms.push({ roleId: 1, permissionId: i, createdAt: now, updatedAt: now });
    }
    await queryInterface.bulkInsert('role_permissions', rolePerms);

    // Default Admin User
    await queryInterface.bulkInsert('users', [{
      id: 1,
      organizationId: 1,
      firstName: 'Super',
      lastName: 'Admin',
      email: 'admin@cmms.com',
      password: passwordHash,
      phone: '+1234567890',
      jobTitle: 'System Administrator',
      department: 'IT',
      employeeId: 'EMP001',
      isActive: true,
      emailVerifiedAt: now,
      createdAt: now,
      updatedAt: now
    }]);

    // Assign Super Admin role to user
    await queryInterface.bulkInsert('user_roles', [{
      userId: 1,
      roleId: 1,
      createdAt: now,
      updatedAt: now
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('user_roles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('role_permissions', null, {});
    await queryInterface.bulkDelete('permissions', null, {});
    await queryInterface.bulkDelete('roles', null, {});
    await queryInterface.bulkDelete('organizations', null, {});
  }
};
