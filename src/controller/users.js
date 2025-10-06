const usersModel = require("../models/users");
const bcrypt = require("bcrypt");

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

const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const [data] = await usersModel.getUserById(id);

    if (!data || data.length === 0) {
      return res.status(404).json({
        statusCode: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: data[0],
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

const createUsers = async (req, res) => {
  try {
    const { nama, email, role = "member", password } = req.body;

    if (!nama || !email || !password) {
      return res.status(400).json({
        statusCode: 400,
        message: "Field nama, email, dan password wajib diisi",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = { nama, email, role, password: hashedPassword };
    const [result] = await usersModel.createUsers(data);

    return res.status(201).json({
      statusCode: 201,
      message: "success",
      data: {
        id: result.insertId,
        nama,
        email,
        role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

const updateUsers = async (req, res) => {
  const { id } = req.params;
  const { nama, email, role, password } = req.body;

  try {
    const updatedData = {};

    if (nama) updatedData.nama = nama;
    if (email) updatedData.email = email;
    if (role) updatedData.role = role;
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

    return res.status(200).json({
      statusCode: 200,
      message: "success",
      data: { id, ...updatedData },
    });
  } catch (err) {
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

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
