'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('work_orders', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'assets', key: 'id' } },
      locationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'locations', key: 'id' } },
      maintenanceRequestId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      preventiveScheduleId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      workOrderNumber: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      maintenanceType: { type: Sequelize.ENUM('corrective','preventive','predictive','emergency','improvement'), allowNull: false },
      priority: { type: Sequelize.ENUM('low','medium','high','emergency'), defaultValue: 'medium' },
      status: { type: Sequelize.ENUM('draft','submitted','pending_approval','approved','assigned','scheduled','in_progress','on_hold','completed','pending_verification','closed','cancelled'), defaultValue: 'draft' },
      assignedTo: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      assignedTeam: Sequelize.STRING(200),
      supervisorId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      createdBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      scheduledStart: Sequelize.DATE,
      scheduledEnd: Sequelize.DATE,
      actualStart: Sequelize.DATE,
      actualEnd: Sequelize.DATE,
      estimatedLabor: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      actualLabor: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      estimatedCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      actualCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      downtime: { type: Sequelize.INTEGER, defaultValue: 0 },
      rootCause: Sequelize.TEXT,
      diagnosis: Sequelize.TEXT,
      resolution: Sequelize.TEXT,
      completionNotes: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('work_orders', ['organizationId']);
    await queryInterface.addIndex('work_orders', ['assetId']);
    await queryInterface.addIndex('work_orders', ['assignedTo']);
    await queryInterface.addIndex('work_orders', ['status']);
  },
  async down(queryInterface) {
    await queryInterface.dropTable('work_orders');
  }
};
