'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('locations', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      parentId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'locations', key: 'id' } },
      name: { type: Sequelize.STRING(200), allowNull: false },
      code: { type: Sequelize.STRING(50), allowNull: false },
      type: { type: Sequelize.ENUM('site','building','floor','room','area','other'), defaultValue: 'other' },
      description: Sequelize.TEXT,
      address: Sequelize.TEXT,
      city: Sequelize.STRING(100),
      state: Sequelize.STRING(100),
      country: Sequelize.STRING(100),
      postalCode: Sequelize.STRING(20),
      latitude: Sequelize.DECIMAL(10,8),
      longitude: Sequelize.DECIMAL(11,8),
      status: { type: Sequelize.ENUM('active','inactive'), defaultValue: 'active' },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('locations', ['organizationId']);
  },
  async down(queryInterface) {
    await queryInterface.dropTable('locations');
  }
};
