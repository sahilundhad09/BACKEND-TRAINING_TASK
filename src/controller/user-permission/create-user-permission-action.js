module.exports = function makeCreateUserPermissionAction({
  createSuccessResponse,
  createErrorResponse,
  createUserPermission,
}) {
  return async (req, res) => {
    try {
      const {
        user_id,
        module_code,
        can_create,
        can_update,
        can_delete,
        can_view,
      } = req.body;

      const result = await createUserPermission({
        user_id,
        module_code,
        can_create,
        can_update,
        can_delete,
        can_view,
      });

      createSuccessResponse(201, result, res);
    } catch (err) {
      console.error("Error in createUserPermissionAction:", err);
      createErrorResponse(err, res);
    }
  };
};
