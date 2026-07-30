'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    // Inventory Parts
    await queryInterface.createTable('inventory_parts', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      partNumber: { type: Sequelize.STRING(100), allowNull: false },
      sku: Sequelize.STRING(100),
      name: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      category: Sequelize.STRING(100),
      manufacturer: Sequelize.STRING(200),
      unit: { type: Sequelize.STRING(50), defaultValue: 'piece' },
      quantity: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      minimumStock: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      maximumStock: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      reorderLevel: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      unitCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      storageLocation: Sequelize.STRING(200),
      supplier: Sequelize.STRING(200),
      image: Sequelize.STRING(500),
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('inventory_parts', ['organizationId']);
    await queryInterface.addIndex('inventory_parts', ['partNumber']);
    await queryInterface.addIndex('inventory_parts', ['category']);

    // Inventory Transactions
    await queryInterface.createTable('inventory_transactions', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      partId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'inventory_parts', key: 'id' }, onDelete: 'CASCADE' },
      type: { type: Sequelize.ENUM('received','issued','returned','transferred','adjusted','consumed','damaged','expired'), allowNull: false },
      quantity: { type: Sequelize.DECIMAL(15,2), allowNull: false },
      previousQuantity: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      newQuantity: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      reference: Sequelize.STRING(100),
      referenceId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'work_orders', key: 'id' } },
      userId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      notes: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
    await queryInterface.addIndex('inventory_transactions', ['partId']);
    await queryInterface.addIndex('inventory_transactions', ['type']);

    // Work Order Parts
    await queryInterface.createTable('work_order_parts', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      workOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'work_orders', key: 'id' }, onDelete: 'CASCADE' },
      partId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'inventory_parts', key: 'id' } },
      quantity: { type: Sequelize.DECIMAL(10,2), defaultValue: 1 },
      unitCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      totalCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    // Vendors
    await queryInterface.createTable('vendors', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      company: { type: Sequelize.STRING(200), allowNull: false },
      contactPerson: Sequelize.STRING(200),
      phone: Sequelize.STRING(50),
      email: Sequelize.STRING(200),
      address: Sequelize.TEXT,
      services: Sequelize.TEXT,
      contractStart: Sequelize.DATEONLY,
      contractEnd: Sequelize.DATEONLY,
      rating: { type: Sequelize.INTEGER, defaultValue: 0 },
      status: { type: Sequelize.ENUM('active','inactive','suspended'), defaultValue: 'active' },
      notes: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });

    // Purchase Orders
    await queryInterface.createTable('purchase_orders', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      vendorId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'vendors', key: 'id' } },
      orderNumber: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      title: { type: Sequelize.STRING(200), allowNull: false },
      status: { type: Sequelize.ENUM('draft','pending_approval','approved','ordered','partially_received','received','cancelled'), defaultValue: 'draft' },
      totalAmount: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      requestedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      approvedBy: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'users', key: 'id' } },
      approvedAt: Sequelize.DATE,
      notes: Sequelize.TEXT,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });

    // Purchase Order Items
    await queryInterface.createTable('purchase_order_items', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      purchaseOrderId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'purchase_orders', key: 'id' }, onDelete: 'CASCADE' },
      partId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'inventory_parts', key: 'id' } },
      description: { type: Sequelize.STRING(500), allowNull: false },
      quantity: { type: Sequelize.DECIMAL(15,2), allowNull: false },
      unitPrice: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      totalPrice: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      receivedQuantity: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('purchase_order_items');
    await queryInterface.dropTable('purchase_orders');
    await queryInterface.dropTable('vendors');
    await queryInterface.dropTable('work_order_parts');
    await queryInterface.dropTable('inventory_transactions');
    await queryInterface.dropTable('inventory_parts');
  }
};
