module.exports = function buildUpdateOtherUserProfile({
  userDb,
  userPermissionDb,
}) {
  return async function updateOtherUserProfile({
    targetUserId,
    currentUserId,
    address1,
    address2,
    phone_number,
  }) {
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

    // Self-update via this endpoint 
    if (targetUserId === currentUserId) {
      const updates = {};
      if (address1 !== undefined) updates.address1 = address1;
      if (address2 !== undefined) updates.address2 = address2;
      if (phone_number !== undefined) updates.phone_number = phone_number;

      const updated = await userDb.updateUser(targetUserId, updates);
      return updated;
    }

    // Non-admins cannot edit admin users
    if (isTargetAdmin && !isCurrentAdmin) {
      throw new Error("CANNOT_UPDATE_ADMIN");
    }

    // Non-admin editing someone else 
    if (!isCurrentAdmin) {
      const perm = await userPermissionDb.getUserPermission(
        currentUserId,
        "USER"
      );

      if (!perm || !perm.can_update) {
        throw new Error("NO_UPDATE_PERMISSION");
      }
    }

    const updates = {};
    if (address1 !== undefined) updates.address1 = address1;
    if (address2 !== undefined) updates.address2 = address2;
    if (phone_number !== undefined) updates.phone_number = phone_number;

    const updatedUser = await userDb.updateUser(targetUserId, updates);

    return updatedUser;
  };
};
