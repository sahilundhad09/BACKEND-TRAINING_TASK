const { Router } = require("express");

const userRoutes = require("./user-routes");
const permissionModuleRoutes = require("./permission-module-routes");
const userPermissionRoutes = require("./user-permissions-routes");

module.exports = function createRoutes(app) {
  app.use("/users", userRoutes);
  app.use("/permission-modules", permissionModuleRoutes);
  app.use("/user-permissions", userPermissionRoutes);
};
