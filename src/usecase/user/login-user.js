module.exports = function buildLoginUser({ userDb, bcrypt }) {
  return async function loginUser({ username, password }) {
    if (!username || !password) {
      throw new Error("USERNAME_AND_PASSWORD_REQUIRED");
    }

    const user = await userDb.getUserByUsername(username);
    if (!user) {
      throw new Error("INVALID_CREDENTIALS");
    }

    if (user.is_deleted) {
      throw new Error("USER_DELETED");
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      throw new Error("INVALID_CREDENTIALS");
    }

    return user; // controller will store in session
  };
};
