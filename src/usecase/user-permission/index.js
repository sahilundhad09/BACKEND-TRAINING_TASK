const {
  userDb,
  permissionModuleDb,
  userPermissionDb,
} = require("../../data-access");

const buildCreateUserPermission = require("./create-user-permission");
const buildUpdateUserPermission = require("./update-user-permission");

const createUserPermission = buildCreateUserPermission({
  userDb,
  permissionModuleDb,
  userPermissionDb,
});

const updateUserPermission = buildUpdateUserPermission({
  userPermissionDb,
});

module.exports = {
  createUserPermission,
  updateUserPermission,
};
