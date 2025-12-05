module.exports = function buildPermissionModuleDb({ PermissionModule }) {
  return {
    createPermissionModule,
    getByCode,
    updatePermissionModule,
    deletePermissionModule,
  };

  async function createPermissionModule(data) {
    return PermissionModule.create(data);
  }

  async function getByCode(module_code) {
    return PermissionModule.findByPk(module_code);
  }

  async function updatePermissionModule(module_code, updates) {
    await PermissionModule.update(updates, {
      where: { module_code },
    });
    return getByCode(module_code);
  }

  async function deletePermissionModule(module_code) {
    // Hard delete – remove row entirely
    return PermissionModule.destroy({
      where: { module_code },
    });
  }
};
