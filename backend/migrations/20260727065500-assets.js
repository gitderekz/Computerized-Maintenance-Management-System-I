'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('assets', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      locationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'locations', key: 'id' } },
      parentId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'assets', key: 'id' } },
      assetTag: { type: Sequelize.STRING(100), allowNull: false, unique: true },
      name: { type: Sequelize.STRING(200), allowNull: false },
      description: Sequelize.TEXT,
      category: Sequelize.STRING(100),
      subcategory: Sequelize.STRING(100),
      manufacturer: Sequelize.STRING(200),
      model: Sequelize.STRING(200),
      serialNumber: Sequelize.STRING(200),
      barcode: Sequelize.STRING(200),
      qrCode: Sequelize.TEXT,
      purchaseDate: Sequelize.DATEONLY,
      installationDate: Sequelize.DATEONLY,
      warrantyStart: Sequelize.DATEONLY,
      warrantyEnd: Sequelize.DATEONLY,
      supplier: Sequelize.STRING(200),
      purchaseCost: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      currentValue: { type: Sequelize.DECIMAL(15,2), defaultValue: 0 },
      expectedLife: { type: Sequelize.INTEGER },
      status: { type: Sequelize.ENUM('operational','under_maintenance','out_of_service','retired','disposed'), defaultValue: 'operational' },
      criticality: { type: Sequelize.ENUM('low','medium','high','critical'), defaultValue: 'medium' },
      notes: Sequelize.TEXT,
      meterType: Sequelize.STRING(100),
      meterUnit: Sequelize.STRING(50),
      image: Sequelize.STRING(500),
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('assets', ['organizationId']);
    await queryInterface.addIndex('assets', ['locationId']);
    await queryInterface.addIndex('assets', ['category']);
    await queryInterface.addIndex('assets', ['status']);
  },
  async down(queryInterface) {
    await queryInterface.dropTable('assets');
  }
};
