const db = require("../../models");
const { User, PermissionModule, UserPermission } = db;

const buildUserDb = require("./user-db");
const buildPermissionModuleDb = require("./permission-module-db");
const buildUserPermissionDb = require("./user-permission-db");

const userDb = buildUserDb({ User });
const permissionModuleDb = buildPermissionModuleDb({ PermissionModule });
const userPermissionDb = buildUserPermissionDb({ UserPermission });

module.exports = {
  userDb,
  permissionModuleDb,
  userPermissionDb,
  models: db,
};
