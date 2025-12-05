const createSuccessResponse = require("../../utils/create-success-response");
const createErrorResponse = require("../../utils/create-error-response");

const {
  registerUser,
  loginUser,
  getUserById,
  updatePassword,
  updateProfile,
  softDeleteUser,
  createUserByAdmin,
  updateOtherUserProfile,
} = require("../../usecase/user");

const makeRegisterUserAction = require("./register-user-action");
const makeLoginUserAction = require("./login-user-action");
const makeGetUserByIdAction = require("./get-user-by-id-action");
const makeUpdatePasswordAction = require("./update-password-action");
const makeUpdateProfileAction = require("./update-profile-action");
const makeSoftDeleteUserAction = require("./soft-delete-user-action");
const makeCreateUserByAdminAction = require("./create-user-by-admin-action");
const makeUpdateOtherUserProfileAction = require("./update-other-user-profile-action");

const registerUserAction = makeRegisterUserAction({
  createSuccessResponse,
  createErrorResponse,
  registerUser,
});

const loginUserAction = makeLoginUserAction({
  createSuccessResponse,
  createErrorResponse,
  loginUser,
});

const getUserByIdAction = makeGetUserByIdAction({
  createSuccessResponse,
  createErrorResponse,
  getUserById,
});

const updatePasswordAction = makeUpdatePasswordAction({
  createSuccessResponse,
  createErrorResponse,
  updatePassword,
});

const updateProfileAction = makeUpdateProfileAction({
  createSuccessResponse,
  createErrorResponse,
  updateProfile,
});

const softDeleteUserAction = makeSoftDeleteUserAction({
  createSuccessResponse,
  createErrorResponse,
  softDeleteUser,
});

const createUserByAdminAction = makeCreateUserByAdminAction({
  createSuccessResponse,
  createErrorResponse,
  createUserByAdmin,
});

const updateOtherUserProfileAction = makeUpdateOtherUserProfileAction({
  createSuccessResponse,
  createErrorResponse,
  updateOtherUserProfile,
});

module.exports = {
  registerUserAction,
  loginUserAction,
  getUserByIdAction,
  updatePasswordAction,
  updateProfileAction,
  softDeleteUserAction,
  createUserByAdminAction,
  updateOtherUserProfileAction,
};
