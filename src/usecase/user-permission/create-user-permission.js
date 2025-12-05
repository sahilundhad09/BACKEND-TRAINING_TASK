module.exports = function buildCreateUserPermission({
  userDb,
  permissionModuleDb,
  userPermissionDb,
}) {
  return async function createUserPermission({
    user_id,
    module_code,
    can_create,
    can_update,
    can_delete,
    can_view,
  }) {
    // Validate user exists
    const user = await userDb.getUserById(user_id);
    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    // Validate module exists
    const module = await permissionModuleDb.getByCode(module_code);
    if (!module) {
      throw new Error("PERMISSION_MODULE_NOT_FOUND");
    }

    // Check if permission already exists
    const existing = await userPermissionDb.getUserPermission(
      user_id,
      module_code
    );
    if (existing) {
      throw new Error("USER_PERMISSION_ALREADY_EXISTS");
    }

    const data = {
      user_id,
      module_code,
      can_create: !!can_create,
      can_update: !!can_update,
      can_delete: !!can_delete,
      can_view: !!can_view,
    };

    const created = await userPermissionDb.createUserPermission(data);

    return created;
  };
};
