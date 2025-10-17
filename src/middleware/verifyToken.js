// src/middleware/verifyToken.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      statusCode: 401,
      message: 'Token tidak ditemukan atau format salah',
    });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        statusCode: 403,
        message: 'Token tidak valid atau sudah kadaluarsa',
      });
    }

    req.user = user; // Simpan info user ke request
    next();
  });
};

module.exports = verifyToken;
