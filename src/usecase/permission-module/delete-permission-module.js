module.exports = function buildDeletePermissionModule({ permissionModuleDb }) {
  return async function deletePermissionModule({ module_code }) {
    const module = await permissionModuleDb.getByCode(module_code);
    if (!module) {
      throw new Error("PERMISSION_MODULE_NOT_FOUND");
    }

    await permissionModuleDb.deletePermissionModule(module_code);

    return { message: "Permission module deleted" };
  };
};
