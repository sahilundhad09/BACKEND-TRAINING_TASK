"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PermissionModule extends Model {
    static associate(models) {
      PermissionModule.belongsTo(models.User, { foreignKey: "created_by" });
      PermissionModule.hasMany(models.UserPermission, {
        foreignKey: "module_code",
      });
    }
  }
  PermissionModule.init(
    {
      module_code: {
        type: DataTypes.STRING(50),
        primaryKey: true,
      },
      module_description: DataTypes.TEXT,
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_by: DataTypes.INTEGER,
      created_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "PermissionModule",
      tableName: "permission_modules",
      timestamps: false,
    }
  );
  return PermissionModule;
};
