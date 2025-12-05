module.exports = function makeUpdateProfileAction({
  createSuccessResponse,
  createErrorResponse,
  updateProfile,
}) {
  return async (req, res) => {
    try {
      const userId = req.session.userId;
      const { address1, address2, phone_number } = req.body;

      const updated = await updateProfile({
        userId,
        address1,
        address2,
        phone_number,
      });

      createSuccessResponse(200, updated, res);
    } catch (err) {
      console.error("Error in updateProfileAction:", err);
      createErrorResponse(err, res);
    }
  };
};
