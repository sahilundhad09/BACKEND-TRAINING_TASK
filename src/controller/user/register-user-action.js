
module.exports = function makeRegisterUserAction({
  createSuccessResponse,
  createErrorResponse,
  registerUser,
}) {
  return async (req, res) => {
    
    try {
      const result = await registerUser({
        username: req.body.username,
        password: req.body.password,
        address1: req.body.address1,
        address2: req.body.address2,
        phone_number: req.body.phone_number,
      });

      createSuccessResponse(201, result, res);
    } catch (err) {
      console.error("Error in registerUserAction:", err);
      createErrorResponse(err, res);
    }
  };
};
