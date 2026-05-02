const dbPool = require("../config/database");

const getUserByEmail = (email) => {
  const sqlQuery = "SELECT * FROM users WHERE email = ?";
  return dbPool.execute(sqlQuery, [email]);
};

// READ - GET
const getAllUsers = () => {
  const SQLQuery = "SELECT * FROM users";
  return dbPool.execute(SQLQuery);
};

// READ - GET BY ID
const getUserById = (id) => {
  const SQLQuery = "SELECT * FROM users WHERE user_id = ?";
  return dbPool.execute(SQLQuery, [id]);
};

// CREATE USER
const createUsers = (data) => {
  const sqlQuery = `
    INSERT INTO users (full_name, email, role, password)
    VALUES (?, ?, ?, ?)
  `;
  const values = [data.full_name, data.email, data.role, data.password];
  return dbPool.execute(sqlQuery, values);
};

// UPDATE USER
const updateUsers = (id, data) => {
  // Dynamically build query berdasarkan field yang dikirim
  const fields = [];
  const values = [];

  if (data.full_name) {
    fields.push("full_name = ?");
    values.push(data.full_name);
  }
  if (data.email) {
    fields.push("email = ?");
    values.push(data.email);
  }
  if (data.role) {
    fields.push("role = ?");
    values.push(data.role);
  }
  if (data.password) {
    fields.push("password = ?");
    values.push(data.password);
  }

  // Jika tidak ada field diubah
  if (fields.length === 0) {
    return Promise.resolve([{ affectedRows: 0 }]);
  }

  const sqlQuery = `
    UPDATE users 
    SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP 
    WHERE user_id = ?
  `;

  values.push(id);

  return dbPool.execute(sqlQuery, values);
};

// DELETE
const deleteUsers = (id) => {
  const SQLQuery = "DELETE FROM users WHERE user_id = ?";
  return dbPool.execute(SQLQuery, [id]);
};

module.exports = {
  getUserByEmail,
  getAllUsers,
  getUserById,
  createUsers,
  updateUsers,
  deleteUsers,
};
