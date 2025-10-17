const usersModel = require("../models/users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        statusCode: 400,
        message: "Email dan password wajib diisi",
      });
    }

    const [rows] = await usersModel.getUserByEmail(email);
    const user = rows[0];

    if (!user) {
      return res.status(404).json({
        statusCode: 404,
        message: "User tidak ditemukan",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        statusCode: 401,
        message: "Password salah",
      });
    }

    // Hapus password sebelum kirim ke frontend
    const { password: _, ...userData } = user;

    // 🔥 Buat JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '6h' } // Token berlaku 6 jam
    );

    return res.status(200).json({
      statusCode: 200,
      message: "Login berhasil",
      data: userData,
      token, // kirim token ke frontend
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
