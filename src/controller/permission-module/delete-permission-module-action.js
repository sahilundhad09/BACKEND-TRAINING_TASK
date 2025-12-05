module.exports = function makeDeletePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  deletePermissionModule,
}) {
  return async (req, res) => {
    try {
      const module_code = req.params.moduleCode;

      const result = await deletePermissionModule({ module_code });

      createSuccessResponse(200, result, res);
    } catch (err) {
      console.error("Error in deletePermissionModuleAction:", err);
      createErrorResponse(err, res);
    }
  };
};
