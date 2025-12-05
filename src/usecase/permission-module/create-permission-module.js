module.exports = function buildCreatePermissionModule({ permissionModuleDb }) {
  return async function createPermissionModule({
    module_code,
    module_description,
    created_by,
  }) {
    if (!module_code) {
      throw new Error("MODULE_CODE_REQUIRED");
    }

    const existing = await permissionModuleDb.getByCode(module_code);
    if (existing) {
      throw new Error("MODULE_CODE_ALREADY_EXISTS");
    }

    const moduleData = {
      module_code,
      module_description,
      is_active: true,
      created_by,
    };

    const created = await permissionModuleDb.createPermissionModule(moduleData);

    return {
      module_code: created.module_code,
      module_description: created.module_description,
      is_active: created.is_active,
      created_by: created.created_by,
      created_at: created.created_at,
    };
  };
};
