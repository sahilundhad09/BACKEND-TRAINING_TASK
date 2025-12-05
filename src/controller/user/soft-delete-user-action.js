module.exports = function makeSoftDeleteUserAction({
  createSuccessResponse,
  createErrorResponse,
  softDeleteUser,
}) {
  return async (req, res) => {
    try {
      const targetUserId = parseInt(req.params.id, 10);
      const currentUserId = req.session.userId;

      const result = await softDeleteUser({
        targetUserId,
        currentUserId,
      });

      createSuccessResponse(200, result, res);
    } catch (err) {
      console.error("Error in softDeleteUserAction:", err);
      createErrorResponse(err, res);
    }
  };
};
