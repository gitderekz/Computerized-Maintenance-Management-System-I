'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('organizations', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(200), allowNull: false },
      code: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      email: Sequelize.STRING(200),
      phone: Sequelize.STRING(50),
      address: Sequelize.TEXT,
      city: Sequelize.STRING(100),
      state: Sequelize.STRING(100),
      country: Sequelize.STRING(100),
      postalCode: Sequelize.STRING(20),
      website: Sequelize.STRING(200),
      logo: Sequelize.STRING(500),
      taxId: Sequelize.STRING(100),
      currency: { type: Sequelize.STRING(10), defaultValue: 'USD' },
      timezone: { type: Sequelize.STRING(50), defaultValue: 'UTC' },
      dateFormat: { type: Sequelize.STRING(20), defaultValue: 'YYYY-MM-DD' },
      status: { type: Sequelize.ENUM('active','inactive'), defaultValue: 'active' },
      settings: { type: Sequelize.JSON, defaultValue: {} },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: { type: Sequelize.DATE }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('organizations');
  }
};
