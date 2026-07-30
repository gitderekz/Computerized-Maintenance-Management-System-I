'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      "ALTER TABLE locations MODIFY COLUMN type ENUM('site', 'building', 'floor', 'room', 'area', 'warehouse', 'other') DEFAULT 'other';"
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      "ALTER TABLE locations MODIFY COLUMN type ENUM('site', 'building', 'floor', 'room', 'area', 'other') DEFAULT 'other';"
    );
  }
};
