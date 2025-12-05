module.exports = function buildUserDb({ User }) {
  return {
    createUser,
    getUserByUsername,
    getUserById,
    updateUser,
    softDeleteUser,
    updatePassword,
  };

  async function createUser(data) {
    return User.create(data);
  }

  async function getUserByUsername(username) {
    return User.findOne({ where: { username, is_deleted: false } });
  }

  async function getUserById(id) {
    return User.findOne({ where: { id, is_deleted: false } });
  }

  async function updateUser(id, updates) {
    await User.update(updates, { where: { id, is_deleted: false } });
    return getUserById(id);
  }

  async function softDeleteUser(id, deletedBy) {
    const now = new Date();
    await User.update(
      {
        is_deleted: true,
        deleted_by: deletedBy,
        deleted_at: now,
      },
      { where: { id } }
    );
  }

  async function updatePassword(id, passwordHash) {
    await User.update({ password: passwordHash }, { where: { id } });
  }
};
