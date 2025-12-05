const express = require("express");
const router = express.Router();

const userPermissionController = require("../controller/user-permission");
const { requireAuth } = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/admin");

router.post(
  "/",
  requireAuth,
  requireAdmin,
  userPermissionController.createUserPermissionAction
);

router.patch(
  "/:userId/:moduleCode",
  requireAuth,
  requireAdmin,
  userPermissionController.updateUserPermissionAction
);

module.exports = router;
