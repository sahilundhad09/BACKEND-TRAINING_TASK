module.exports = function makeLoginUserAction({
  createSuccessResponse,
  createErrorResponse,
  loginUser,
}) {
  return async (req, res) => {
    try {
      const user = await loginUser({
        username: req.body.username,
        password: req.body.password,
      });

      // set session
      req.session.userId = user.id;
      req.session.isAdmin = user.is_admin;

      const data = {
        id: user.id,
        username: user.username,
        is_admin: user.is_admin,
      };

      createSuccessResponse(200, data, res);
    } catch (err) {
      console.error("Error in loginUserAction:", err);
      createErrorResponse(err, res);
    }
  };
};
