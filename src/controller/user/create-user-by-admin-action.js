module.exports = function makeCreateUserByAdminAction({
  createSuccessResponse,
  createErrorResponse,
  createUserByAdmin,
}) {
  return async (req, res) => {
    try {
      const currentUserId = req.session.userId;
      const { username, password, address1, address2, phone_number } = req.body;

      const user = await createUserByAdmin({
        currentUserId,
        username,
        password,
        address1,
        address2,
        phone_number,
      });

      createSuccessResponse(201, user, res);
    } catch (err) {
      console.error("Error in createUserByAdminAction:", err);
      createErrorResponse(err, res);
    }
  };
};
