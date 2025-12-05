const createSuccessResponse = require("../../utils/create-success-response");
const createErrorResponse = require("../../utils/create-error-response");

const {
  createUserPermission,
  updateUserPermission,
} = require("../../usecase/user-permission");

const makeCreateUserPermissionAction = require("./create-user-permission-action");
const makeUpdateUserPermissionAction = require("./update-user-permission-action");

const createUserPermissionAction = makeCreateUserPermissionAction({
  createSuccessResponse,
  createErrorResponse,
  createUserPermission,
});

const updateUserPermissionAction = makeUpdateUserPermissionAction({
  createSuccessResponse,
  createErrorResponse,
  updateUserPermission,
});

module.exports = {
  createUserPermissionAction,
  updateUserPermissionAction,
};
