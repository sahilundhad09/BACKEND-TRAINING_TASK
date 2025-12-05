module.exports = function makeUpdateUserPermissionAction({
  createSuccessResponse,
  createErrorResponse,
  updateUserPermission,
}) {
  return async (req, res) => {
    try {
      const user_id = parseInt(req.params.userId, 10);
      const module_code = req.params.moduleCode;

      const { can_create, can_update, can_delete, can_view } = req.body;

      const result = await updateUserPermission({
        user_id,
        module_code,
        can_create,
        can_update,
        can_delete,
        can_view,
      });

      createSuccessResponse(200, result, res);
    } catch (err) {
      console.error("Error in updateUserPermissionAction:", err);
      createErrorResponse(err, res);
    }
  };
};
