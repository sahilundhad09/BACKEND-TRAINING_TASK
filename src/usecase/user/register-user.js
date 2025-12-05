module.exports = function buildRegisterUser({ userDb, bcrypt }) {
  return async function registerUser({ username, password, address1, address2, phone_number }) {
    if (!username || !password) {
      throw new Error("USERNAME_AND_PASSWORD_REQUIRED");
    }

    const existing = await userDb.getUserByUsername(username);
    if (existing) {
      throw new Error("USERNAME_TAKEN");
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userDb.createUser({
      username,
      password: hash,
      address1,
      address2,
      phone_number,
    });

    return {
      id: user.id,
      username: user.username,
      created_at: user.created_at,
    };
  };
};
