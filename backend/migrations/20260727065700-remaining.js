'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    // Maintenance Requests
    await queryInterface.createTable('maintenance_requests', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'assets', key: 'id' } },
      locationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'locations', key: 'id' } },
      requestNumber: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      category: Sequelize.STRING(100),
      priority: { type: Sequelize.ENUM('low','medium','high','emergency'), defaultValue: 'medium' },
      status: { type: Sequelize.ENUM('submitted','under_review','approved','rejected','converted','cancelled','closed'), defaultValue: 'submitted' },
      requestedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      assignedTo: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      approvedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      approvedAt: Sequelize.DATE,
      rejectionReason: Sequelize.TEXT,
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('maintenance_requests', ['organizationId']);
    await queryInterface.addIndex('maintenance_requests', ['status']);

    // Work Order Tasks
    await queryInterface.createTable('work_order_tasks', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'work_orders', key: 'id' }, onDelete: 'CASCADE' },
      title: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      status: { type: Sequelize.ENUM('pending','in_progress','completed','skipped','failed'), defaultValue: 'pending' },
      assignedTo: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      estimatedHours: { type: Sequelize.DECIMAL(8,2), defaultValue: 0 },
      actualHours: { type: Sequelize.DECIMAL(8,2), defaultValue: 0 },
      notes: Sequelize.TEXT,
      completedAt: Sequelize.DATE,
      completedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      sortOrder: { type: Sequelize.INTEGER, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Work Order Comments
    await queryInterface.createTable('work_order_comments', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'work_orders', key: 'id' }, onDelete: 'CASCADE' },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      comment: { type: Sequelize.TEXT, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Work Order Attachments
    await queryInterface.createTable('work_order_attachments', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'work_orders', key: 'id' }, onDelete: 'CASCADE' },
      fileName: { type: Sequelize.STRING(255), allowNull: false },
      filePath: { type: Sequelize.STRING(500), allowNull: false },
      fileSize: Sequelize.INTEGER,
      mimeType: Sequelize.STRING(100),
      uploadedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Preventive Schedules
    await queryInterface.createTable('preventive_schedules', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'assets', key: 'id' }, onDelete: 'CASCADE' },
      title: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      frequencyType: { type: Sequelize.ENUM('daily','weekly','monthly','quarterly','semi_annually','annually','meter_based','hybrid'), allowNull: false },
      frequencyValue: { type: Sequelize.INTEGER, defaultValue: 1 },
      frequencyUnit: { type: Sequelize.ENUM('days','weeks','months','years','hours','km','cycles') },
      meterThreshold: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      meterType: Sequelize.STRING(100),
      priority: { type: Sequelize.ENUM('low','medium','high','critical'), defaultValue: 'medium' },
      status: { type: Sequelize.ENUM('active','inactive','completed'), defaultValue: 'active' },
      lastGenerated: Sequelize.DATE,
      nextDueDate: Sequelize.DATE,
      assignedTeam: Sequelize.STRING(200),
      estimatedDuration: { type: Sequelize.INTEGER, defaultValue: 60 },
      instructions: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('preventive_schedules', ['organizationId']);
    await queryInterface.addIndex('preventive_schedules', ['assetId']);
    await queryInterface.addIndex('preventive_schedules', ['nextDueDate']);

    // Checklist Items
    await queryInterface.createTable('checklist_items', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      scheduleId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'preventive_schedules', key: 'id' }, onDelete: 'CASCADE' },
      title: { type: Sequelize.STRING(200), allowNull: false },
      type: { type: Sequelize.ENUM('boolean','numeric','text','pass_fail'), defaultValue: 'boolean' },
      required: { type: Sequelize.BOOLEAN, defaultValue: true },
      sortOrder: { type: Sequelize.INTEGER, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Inspections
    await queryInterface.createTable('inspections', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'assets', key: 'id' }, onDelete: 'CASCADE' },
      title: { type: Sequelize.STRING(200), allowNull: false },
      type: { type: Sequelize.ENUM('scheduled','ad_hoc','safety','equipment','facility'), allowNull: false },
      status: { type: Sequelize.ENUM('pending','in_progress','completed','failed'), defaultValue: 'pending' },
      scheduledDate: Sequelize.DATE,
      completedDate: Sequelize.DATE,
      inspectedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      notes: Sequelize.TEXT,
      result: { type: Sequelize.ENUM('pass','fail','conditional_pass') },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });

    // Inspection Results
    await queryInterface.createTable('inspection_results', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      inspectionId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'inspections', key: 'id' }, onDelete: 'CASCADE' },
      checklistItem: { type: Sequelize.STRING(200), allowNull: false },
      result: Sequelize.STRING(50),
      value: Sequelize.STRING(255),
      notes: Sequelize.TEXT,
      passed: { type: Sequelize.BOOLEAN, defaultValue: true },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('inspection_results');
    await queryInterface.dropTable('inspections');
    await queryInterface.dropTable('checklist_items');
    await queryInterface.dropTable('preventive_schedules');
    await queryInterface.dropTable('work_order_attachments');
    await queryInterface.dropTable('work_order_comments');
    await queryInterface.dropTable('work_order_tasks');
    await queryInterface.dropTable('maintenance_requests');
  }
};
