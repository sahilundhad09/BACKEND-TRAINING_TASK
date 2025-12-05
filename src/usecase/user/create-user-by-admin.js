module.exports = function buildCreateUserByAdmin({
  userDb,
  userPermissionDb,
  bcrypt,
}) {
  return async function createUserByAdmin({
    currentUserId,
    username,
    password,
    address1,
    address2,
    phone_number,
  }) {
    if (!currentUserId) {
      throw new Error("CURRENT_USER_ID_REQUIRED");
    }
    if (!username || !password) {
      throw new Error("USERNAME_AND_PASSWORD_REQUIRED");
    }

    const currentUser = await userDb.getUserById(currentUserId);
    if (!currentUser) {
      throw new Error("CURRENT_USER_NOT_FOUND");
    }

    const isCurrentAdmin = !!currentUser.is_admin;

    // Non-admins need USER + can_create permission
    if (!isCurrentAdmin) {
      const perm = await userPermissionDb.getUserPermission(
        currentUserId,
        "USER"
      );

      if (!perm || !perm.can_create) {
        throw new Error("NO_CREATE_PERMISSION");
      }
    }

    const existing = await userDb.getUserByUsername(username);
    if (existing) {
      throw new Error("USERNAME_TAKEN");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await userDb.createUser({
      username,
      password: passwordHash,
      address1,
      address2,
      phone_number,
    });

    return {
      id: user.id,
      username: user.username,
      address1: user.address1,
      address2: user.address2,
      phone_number: user.phone_number,
      created_at: user.created_at,
      is_admin: user.is_admin,
    };
  };
};
