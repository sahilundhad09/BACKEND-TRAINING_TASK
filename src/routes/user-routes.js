const express = require("express");
const router = express.Router();

const userController = require("../controller/user");
const { requireAuth } = require("../middlewares/auth");

// public
router.post("/register", userController.registerUserAction);
router.post("/login", userController.loginUserAction);

// admin/permission-based
router.post("/", requireAuth, userController.createUserByAdminAction);

// view user by id (self or others)
// Uses permission check inside usecase: USER + can_view for others
router.get("/:id", requireAuth, userController.getUserByIdAction);

// update own password
router.patch("/password", requireAuth, userController.updatePasswordAction);

// update own profile
router.patch("/profile", requireAuth, userController.updateProfileAction);

// update other user profile (or self through this path too)
// Uses permission check inside usecase: USER + can_update for others
router.patch("/:id", requireAuth, userController.updateOtherUserProfileAction);

// soft delete user
// Uses permission check inside usecase: USER + can_delete for others
router.delete("/:id", requireAuth, userController.softDeleteUserAction);

module.exports = router;
