module.exports = function makeUpdatePasswordAction({
  createSuccessResponse,
  createErrorResponse,
  updatePassword,
}) {
  return async (req, res) => {
    try {
      const userId = req.session.userId;
      const { oldPassword, newPassword } = req.body;

      await updatePassword({ userId, oldPassword, newPassword });

      createSuccessResponse(200, { message: "Password updated" }, res);
    } catch (err) {
      console.error("Error in updatePasswordAction:", err);
      createErrorResponse(err, res);
    }
  };
};
