'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    // Asset Documents
    await queryInterface.createTable('asset_documents', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'assets', key: 'id' }, onDelete: 'CASCADE' },
      name: { type: Sequelize.STRING(200), allowNull: false },
      type: { type: Sequelize.STRING(50), allowNull: false },
      filePath: { type: Sequelize.STRING(500), allowNull: false },
      fileSize: Sequelize.INTEGER,
      mimeType: Sequelize.STRING(100),
      description: Sequelize.TEXT,
      uploadedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Asset Meter Readings
    await queryInterface.createTable('asset_meter_readings', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'assets', key: 'id' }, onDelete: 'CASCADE' },
      meterType: { type: Sequelize.STRING(100), allowNull: false },
      reading: { type: Sequelize.DECIMAL(15,2), allowNull: false },
      readingDate: { type: Sequelize.DATE, allowNull: false },
      notes: Sequelize.TEXT,
      recordedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Maintenance Costs
    await queryInterface.createTable('maintenance_costs', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'assets', key: 'id' } },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'work_orders', key: 'id' } },
      type: { type: Sequelize.ENUM('labor','parts','external_service','transportation','other'), allowNull: false },
      description: Sequelize.STRING(500),
      amount: { type: Sequelize.DECIMAL(15,2), allowNull: false },
      date: { type: Sequelize.DATEONLY, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Downtime Records
    await queryInterface.createTable('downtime_records', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      assetId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'assets', key: 'id' }, onDelete: 'CASCADE' },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'work_orders', key: 'id' } },
      startTime: { type: Sequelize.DATE, allowNull: false },
      endTime: Sequelize.DATE,
      duration: { type: Sequelize.INTEGER, defaultValue: 0 },
      reason: Sequelize.TEXT,
      rootCause: Sequelize.TEXT,
      productionImpact: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Notifications
    await queryInterface.createTable('notifications', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      type: { type: Sequelize.STRING(100), allowNull: false },
      title: { type: Sequelize.STRING(200), allowNull: false },
      message: Sequelize.TEXT,
      data: { type: Sequelize.JSON, defaultValue: {} },
      isRead: { type: Sequelize.BOOLEAN, defaultValue: false },
      readAt: Sequelize.DATE,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
    await queryInterface.addIndex('notifications', ['userId']);
    await queryInterface.addIndex('notifications', ['isRead']);

    // Audit Logs
    await queryInterface.createTable('audit_logs', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      action: { type: Sequelize.STRING(100), allowNull: false },
      entity: { type: Sequelize.STRING(100), allowNull: false },
      entityId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      oldValues: { type: Sequelize.JSON, allowNull: true },
      newValues: { type: Sequelize.JSON, allowNull: true },
      ipAddress: Sequelize.STRING(50),
      userAgent: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
    await queryInterface.addIndex('audit_logs', ['organizationId']);
    await queryInterface.addIndex('audit_logs', ['entity','entityId']);
    await queryInterface.addIndex('audit_logs', ['createdAt']);

    // Refresh Tokens
    await queryInterface.createTable('refresh_tokens', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      token: { type: Sequelize.STRING(500), allowNull: false },
      expiresAt: { type: Sequelize.DATE, allowNull: false },
      revoked: { type: Sequelize.BOOLEAN, defaultValue: false },
      revokedAt: Sequelize.DATE,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Login History
    await queryInterface.createTable('login_history', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      ipAddress: Sequelize.STRING(50),
      userAgent: Sequelize.TEXT,
      loginAt: { type: Sequelize.DATE, allowNull: false },
      success: { type: Sequelize.BOOLEAN, defaultValue: true },
      failureReason: Sequelize.STRING(255),
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('login_history');
    await queryInterface.dropTable('refresh_tokens');
    await queryInterface.dropTable('audit_logs');
    await queryInterface.dropTable('notifications');
    await queryInterface.dropTable('downtime_records');
    await queryInterface.dropTable('maintenance_costs');
    await queryInterface.dropTable('asset_meter_readings');
    await queryInterface.dropTable('asset_documents');
  }
};
