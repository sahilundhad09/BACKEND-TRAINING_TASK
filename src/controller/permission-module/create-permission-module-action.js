module.exports = function makeCreatePermissionModuleAction({
  createSuccessResponse,
  createErrorResponse,
  createPermissionModule,
}) {
  return async (req, res) => {
    try {
      const { module_code, module_description } = req.body;

      const created_by = req.session.userId; // admin creating this module

      const result = await createPermissionModule({
        module_code,
        module_description,
        created_by,
      });

      createSuccessResponse(201, result, res);
    } catch (err) {
      console.error("Error in createPermissionModuleAction:", err);
      createErrorResponse(err, res);
    }
  };
};
