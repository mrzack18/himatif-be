const usersModel = require("../models/users");
const bcrypt = require("bcrypt");

// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const [data] = await usersModel.getAllUsers();

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

// GET USER BY ID
const getUserById = async (req, res) => {
  const { id } = req.params;

  // Authorization Check: Admin or Self
  if (req.user.role !== 'admin' && req.user.role !== 'super_admin' && req.user.id !== parseInt(id)) {
    return res.status(403).json({
      statusCode: 403,
      message: "Forbidden: You can only view your own profile",
    });
  }

  try {
    const [data] = await usersModel.getUserById(id);

    if (!data || data.length === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "User not found",
      });
    }

    // Exclude password
    const { password: _, ...userData } = data[0];

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: userData,
    });
  } catch (err) {
    console.error("Error getUserById:", err);
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

// CREATE USER
const createUsers = async (req, res) => {
  try {
    const { full_name, email, role = "member", password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        statusCode: 400,
        message: "Field full_name, email, dan password wajib diisi",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = { full_name, email, role, password: hashedPassword };
    const [result] = await usersModel.createUsers(data);

    return res.status(201).json({
      statusCode: 201,
      message: "success",
      data: {
        id: result.insertId,
        full_name,
        email,
        role,
      },
    });
  } catch (err) {
    console.error("Error createUsers:", err);
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

// UPDATE USER
const updateUsers = async (req, res) => {
  const { id } = req.params;
  const { full_name, email, role, password } = req.body;

  // Authorization Check: Admin or Self
  if (req.user.role !== 'admin' && req.user.role !== 'super_admin' && req.user.id !== parseInt(id)) {
    return res.status(403).json({
      statusCode: 403,
      message: "Forbidden: You can only update your own profile",
    });
  }

  // Prevent non-admin from changing role
  if (req.user.role !== 'admin' && req.user.role !== 'super_admin' && role && role !== req.user.role) {
    return res.status(403).json({
      statusCode: 403,
      message: "Forbidden: You cannot change your own role",
    });
  }

  try {
    const updatedData = {};

    if (full_name) updatedData.full_name = full_name;
    if (email) updatedData.email = email;
    if (role && (req.user.role === 'admin' || req.user.role === 'super_admin')) updatedData.role = role; // Only admin/super_admin can update role
    if (password) updatedData.password = await bcrypt.hash(password, 10);

    if (Object.keys(updatedData).length === 0) {
      return res.status(400).json({
        statusCode: 400,
        message: "Tidak ada data yang diupdate",
      });
    }

    const [result] = await usersModel.updateUsers(id, updatedData);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "User not found",
      });
    }

    // Exclude password from the response
    const { password: _, ...responseData } = updatedData;

    return res.status(200).json({
      statusCode: 200,
      message: "User updated successfully",
      data: {
        user_id: id,
        ...responseData
      },
    });
  } catch (err) {
    console.error("Error updateUsers:", err);
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

// DELETE USER
const deleteUsers = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await usersModel.deleteUsers(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: { id },
    });
  } catch (err) {
    console.error("Error deleteUsers:", err);
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUsers,
  updateUsers,
  deleteUsers,
};
