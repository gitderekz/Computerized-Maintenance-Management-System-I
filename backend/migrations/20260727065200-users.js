'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      organizationId: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'organizations', key: 'id' }, onDelete: 'CASCADE' },
      firstName: { type: Sequelize.STRING(100), allowNull: false },
      lastName: { type: Sequelize.STRING(100), allowNull: false },
      email: { type: Sequelize.STRING(200), allowNull: false, unique: true },
      password: { type: Sequelize.STRING(255), allowNull: false },
      phone: Sequelize.STRING(50),
      avatar: Sequelize.STRING(500),
      jobTitle: Sequelize.STRING(200),
      department: Sequelize.STRING(200),
      employeeId: Sequelize.STRING(50),
      skills: { type: Sequelize.JSON, defaultValue: [] },
      certifications: Sequelize.TEXT,
      isActive: { type: Sequelize.BOOLEAN, defaultValue: true },
      emailVerifiedAt: Sequelize.DATE,
      lastLoginAt: Sequelize.DATE,
      notificationPreferences: { type: Sequelize.JSON, defaultValue: {} },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
      deletedAt: Sequelize.DATE
    });
    await queryInterface.addIndex('users', ['organizationId']);
    await queryInterface.addIndex('users', ['email']);
  },
  async down(queryInterface) {
    await queryInterface.dropTable('users');
  }
};
