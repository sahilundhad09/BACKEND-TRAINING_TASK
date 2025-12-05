const express = require("express");
const router = express.Router();

const permissionModuleController = require("../controller/permission-module");
const { requireAuth } = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/admin");

// All permission module operations are admin-only
router.post(
  "/",
  requireAuth,
  requireAdmin,
  permissionModuleController.createPermissionModuleAction
);

router.patch(
  "/:moduleCode",
  requireAuth,
  requireAdmin,
  permissionModuleController.updatePermissionModuleAction
);

router.delete(
  "/:moduleCode",
  requireAuth,
  requireAdmin,
  permissionModuleController.deletePermissionModuleAction
);

module.exports = router;
