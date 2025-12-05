"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class UserPermission extends Model {
    static associate(models) {
      UserPermission.belongsTo(models.User, { foreignKey: "user_id" });
      UserPermission.belongsTo(models.PermissionModule, { foreignKey: "module_code" });
    }
  }

  UserPermission.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      module_code: {
        type: DataTypes.STRING(50),
        primaryKey: true,
      },
      can_create: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      can_update: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      can_delete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      can_view: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "UserPermission",
      tableName: "user_permissions",
      timestamps: false,
    }
  );

  return UserPermission;
};
