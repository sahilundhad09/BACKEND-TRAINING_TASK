module.exports = function buildGetUserById({ userDb, userPermissionDb }) {
  return async function getUserById({ requestedUserId, currentUserId }) {
    if (!requestedUserId) {
      throw new Error("REQUESTED_USER_ID_REQUIRED");
    }
    if (!currentUserId) {
      throw new Error("CURRENT_USER_ID_REQUIRED");
    }

    const currentUser = await userDb.getUserById(currentUserId);
    if (!currentUser) {
      throw new Error("CURRENT_USER_NOT_FOUND");
    }

    const targetUser = await userDb.getUserById(requestedUserId);
    if (!targetUser) {
      throw new Error("USER_NOT_FOUND");
    }

    const isCurrentAdmin = !!currentUser.is_admin;

    // Self-view - always allowed
    if (requestedUserId === currentUserId) {
      return targetUser;
    }

    // Non-admin viewing other user 
    if (!isCurrentAdmin) {
      const userPermission = await userPermissionDb.getUserPermission(
        currentUserId,
        "USER"
      );

      if (!userPermission || !userPermission.can_view) {
        throw new Error("NO_VIEW_PERMISSION");
      }
    }

    // Admin can view anyone
    return targetUser;
  };
};
