module.exports = function buildUpdatePassword({ userDb, bcrypt }) {
  return async function updatePassword({ userId, oldPassword, newPassword }) {
    const user = await userDb.getUserById(userId);
    if (!user) throw new Error("USER_NOT_FOUND");

    const ok = await bcrypt.compare(oldPassword, user.password);
    if (!ok) throw new Error("INVALID_OLD_PASSWORD");

    const hash = await bcrypt.hash(newPassword, 10);
    await userDb.updatePassword(userId, hash);
  };
};
