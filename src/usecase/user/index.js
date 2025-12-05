const bcrypt = require("bcrypt");
const { userDb, userPermissionDb } = require("../../data-access");

const buildRegisterUser = require("./register-user");
const buildLoginUser = require("./login-user");
const buildGetUserById = require("./get-user-by-id");
const buildUpdatePassword = require("./update-password");
const buildUpdateProfile = require("./update-profile");
const buildSoftDeleteUser = require("./soft-delete-user");
const buildCreateUserByAdmin = require("./create-user-by-admin");
const buildUpdateOtherUserProfile = require("./update-other-user-profile");

const registerUser = buildRegisterUser({ userDb, bcrypt });
const loginUser = buildLoginUser({ userDb, bcrypt });

const getUserById = buildGetUserById({
  userDb,
  userPermissionDb,
});

const updatePassword = buildUpdatePassword({ userDb, bcrypt });
const updateProfile = buildUpdateProfile({ userDb });

const softDeleteUser = buildSoftDeleteUser({
  userDb,
  userPermissionDb,
});

const createUserByAdmin = buildCreateUserByAdmin({
  userDb,
  userPermissionDb,
  bcrypt,
});

const updateOtherUserProfile = buildUpdateOtherUserProfile({
  userDb,
  userPermissionDb,
});

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  updatePassword,
  updateProfile,
  softDeleteUser,
  createUserByAdmin,
  updateOtherUserProfile,
};
