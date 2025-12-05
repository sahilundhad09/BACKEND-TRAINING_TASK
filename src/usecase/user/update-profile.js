module.exports = function buildUpdateProfile({ userDb }) {
  return async function updateProfile({ userId, address1, address2, phone_number }) {
    const updates = { address1, address2, phone_number };
    return userDb.updateUser(userId, updates);
  };
};
