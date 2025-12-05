"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("permission_modules", {
      module_code: {
        type: Sequelize.STRING(50),
        primaryKey: true,
        allowNull: false,
      },
      module_description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      created_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "users",   // table name from previous migration
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL", // if user is deleted, keep module but null created_by
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("permission_modules");
  },
};
