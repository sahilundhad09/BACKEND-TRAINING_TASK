module.exports = function buildUpdatePermissionModule({ permissionModuleDb }) {
  return async function updatePermissionModule({
    module_code,
    module_description,
    is_active,
  }) {
    const module = await permissionModuleDb.getByCode(module_code);
    if (!module) {
      throw new Error("PERMISSION_MODULE_NOT_FOUND");
    }

    const updates = {};
    if (module_description !== undefined)
      updates.module_description = module_description;
    if (is_active !== undefined) updates.is_active = is_active;

    const updated = await permissionModuleDb.updatePermissionModule(
      module_code,
      updates
    );

    return {
      module_code: updated.module_code,
      module_description: updated.module_description,
      is_active: updated.is_active,
      created_by: updated.created_by,
      created_at: updated.created_at,
    };
  };
};
