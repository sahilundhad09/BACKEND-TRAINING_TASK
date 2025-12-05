
module.exports = function createSuccessResponse(statusCode, data, res) {
  res.status(statusCode);
  res.send({
    Status: "Success",
    data,
  });
};
