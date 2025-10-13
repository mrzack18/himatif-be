const usersModel = require("../models/users");
const bcrypt = require("bcrypt");

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi input
    if (!email || !password) {
      return res.status(400).json({
        statusCode: 400,
        message: "Email dan password wajib diisi",
      });
    }

    // Cari user berdasarkan email
    const [rows] = await usersModel.getUserByEmail(email);
    const user = rows[0];

    if (!user) {
      return res.status(404).json({
        statusCode: 404,
        message: "User tidak ditemukan",
      });
    }

    // Cek kecocokan password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        statusCode: 401,
        message: "Password salah",
      });
    }

    // Hilangkan password dari response
    const { password: _, ...userData } = user;

    return res.status(200).json({
      statusCode: 200,
      message: "Login berhasil",
      data: userData,
    });
  } catch (err) {
    console.error("Error loginUser:", err);
    return res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

module.exports = { loginUser };
