module.exports = function makeUpdateOtherUserProfileAction({
  createSuccessResponse,
  createErrorResponse,
  updateOtherUserProfile,
}) {
  return async (req, res) => {
    try {
      const targetUserId = parseInt(req.params.id, 10);
      const currentUserId = req.session.userId;

      const { address1, address2, phone_number } = req.body;

      const updatedUser = await updateOtherUserProfile({
        targetUserId,
        currentUserId,
        address1,
        address2,
        phone_number,
      });

      createSuccessResponse(200, updatedUser, res);
    } catch (err) {
      console.error("Error in updateOtherUserProfileAction:", err);
      createErrorResponse(err, res);
    }
  };
};
