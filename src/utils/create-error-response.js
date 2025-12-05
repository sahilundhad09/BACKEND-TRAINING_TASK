module.exports = function createErrorResponse(error, res) {
  res.status(error.status ?? 400);
  res.send({
    Status: "Error",
    data: error.message,
  });
};
