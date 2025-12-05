module.exports = function makeGetUserByIdAction({
  createSuccessResponse,
  createErrorResponse,
  getUserById,
}) {
  return async (req, res) => {
    try {
      const requestedUserId = parseInt(req.params.id, 10);
      const currentUserId = req.session.userId;

      const user = await getUserById({
        requestedUserId,
        currentUserId,
      });

      createSuccessResponse(200, user, res);
    } catch (err) {
      console.error("Error in getUserByIdAction:", err);
      createErrorResponse(err, res);
    }
  };
};
