module.exports = function buildUserPermissionDb({ UserPermission }) {
  return {
    getUserPermission,
    createUserPermission,
    updateUserPermission,
    upsertUserPermission,
    getPermissionsForUser,
  };

  async function getUserPermission(user_id, module_code) {
    return UserPermission.findOne({
      where: { user_id, module_code },
    });
  }

  async function createUserPermission(data) {
    return UserPermission.create(data);
  }

  async function updateUserPermission(user_id, module_code, updates) {
    await UserPermission.update(updates, {
      where: { user_id, module_code },
    });
    return getUserPermission(user_id, module_code);
  }

  async function upsertUserPermission(data) {
    const { user_id, module_code } = data;
    const existing = await getUserPermission(user_id, module_code);
    if (existing) {
      return updateUserPermission(user_id, module_code, data);
    }
    return createUserPermission(data);
  }

  async function getPermissionsForUser(user_id) {
    return UserPermission.findAll({
      where: { user_id },
    });
  }
};
