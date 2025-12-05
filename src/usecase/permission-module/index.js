const { permissionModuleDb } = require("../../data-access");

const buildCreatePermissionModule = require("./create-permission-module");
const buildUpdatePermissionModule = require("./update-permission-module");
const buildDeletePermissionModule = require("./delete-permission-module");

const createPermissionModule = buildCreatePermissionModule({
  permissionModuleDb,
});
const updatePermissionModule = buildUpdatePermissionModule({
  permissionModuleDb,
});
const deletePermissionModule = buildDeletePermissionModule({
  permissionModuleDb,
});

module.exports = {
  createPermissionModule,
  updatePermissionModule,
  deletePermissionModule,
};
