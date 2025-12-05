module.exports = function buildUpdateUserPermission({ userPermissionDb }) {
  return async function updateUserPermission({
    user_id,
    module_code,
    can_create,
    can_update,
    can_delete,
    can_view,
  }) {
    const existing = await userPermissionDb.getUserPermission(
      user_id,
      module_code
    );
    if (!existing) {
      throw new Error("USER_PERMISSION_NOT_FOUND");
    }

    const updates = {};

    if (can_create !== undefined) updates.can_create = !!can_create;
    if (can_update !== undefined) updates.can_update = !!can_update;
    if (can_delete !== undefined) updates.can_delete = !!can_delete;
    if (can_view !== undefined) updates.can_view = !!can_view;

    const updated = await userPermissionDb.updateUserPermission(
      user_id,
      module_code,
      updates
    );

    return updated;
  };
};
