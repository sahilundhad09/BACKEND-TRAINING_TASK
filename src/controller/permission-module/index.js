const createSuccessResponse = require("../../utils/create-success-response");
const createErrorResponse = require("../../utils/create-error-response");

const {
  createPermissionModule,
  updatePermissionModule,
  deletePermissionModule,
} = require("../../usecase/permission-module");

const makeCreatePermissionModuleAction = require("./create-permission-module-action");
const makeUpdatePermissionModuleAction = require("./update-permission-module-action");
const makeDeletePermissionModuleAction = require("./delete-permission-module-action");

const createPermissionModuleAction = makeCreatePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  createPermissionModule,
});

const updatePermissionModuleAction = makeUpdatePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  updatePermissionModule,
});

const deletePermissionModuleAction = makeDeletePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  deletePermissionModule,
});

module.exports = {
  createPermissionModuleAction,
  updatePermissionModuleAction,
  deletePermissionModuleAction,
};
