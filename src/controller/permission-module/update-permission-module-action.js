module.exports = function makeUpdatePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  updatePermissionModule,
}) {
  return async (req, res) => {
    try {
      const module_code = req.params.moduleCode;
      const { module_description, is_active } = req.body;

      const result = await updatePermissionModule({
        module_code,
        module_description,
        is_active,
      });

      createSuccessResponse(200, result, res);
    } catch (err) {
      console.error("Error in updatePermissionModuleAction:", err);
      createErrorResponse(err, res);
    }
  };
};
