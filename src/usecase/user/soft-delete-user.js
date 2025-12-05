module.exports = function buildSoftDeleteUser({ userDb, userPermissionDb }) {
  return async function softDeleteUser({ targetUserId, currentUserId }) {
    if (!targetUserId) {
      throw new Error("TARGET_USER_ID_REQUIRED");
    }
    if (!currentUserId) {
      throw new Error("CURRENT_USER_ID_REQUIRED");
    }

    const currentUser = await userDb.getUserById(currentUserId);
    if (!currentUser) {
      throw new Error("CURRENT_USER_NOT_FOUND");
    }

    const targetUser = await userDb.getUserById(targetUserId);
    if (!targetUser) {
      throw new Error("USER_NOT_FOUND");
    }

    const isCurrentAdmin = !!currentUser.is_admin;
    const isTargetAdmin = !!targetUser.is_admin;

    //  Nobody can delete themselves
    if (targetUserId === currentUserId) {
      throw new Error("SELF_DELETE_NOT_ALLOWED");
    }

    //  Non-admins can never delete admins
    if (isTargetAdmin && !isCurrentAdmin) {
      throw new Error("CANNOT_DELETE_ADMIN");
    }

    //  Non-admins need USER + can_delete permission
    if (!isCurrentAdmin) {
      const userPermission = await userPermissionDb.getUserPermission(
        currentUserId,
        "USER"
      );

      if (!userPermission || !userPermission.can_delete) {
        throw new Error("NO_DELETE_PERMISSION");
      }
    }

    // All checks passed - soft-delete
    await userDb.softDeleteUser(targetUserId, currentUserId);

    return { message: "User soft deleted" };
  };
};
