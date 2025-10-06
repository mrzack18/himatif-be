const usersModel = require('../models/users');
const bcrypt = require('bcrypt');

const basicAuth = async (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Restricted Access"');
    return res.status(401).json({
      statusCode: 401,
      message: 'Authorization header missing or invalid',
    });
  }

  try {
    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8');
    const [email, password] = credentials.split(':');

    if (!email || !password) {
      return res.status(400).json({
        statusCode: 400,
        message: 'Email or password missing',
      });
    }

    const [rows] = await usersModel.getUserByEmail(email);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({
        statusCode: 401,
        message: 'User not found',
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        statusCode: 401,
        message: 'Invalid password',
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    return next();
  } catch (err) {
    console.error('Auth error:', err);
    return res.status(500).json({
      statusCode: 500,
      message: 'Internal Server Error',
      error: err.message,
    });
  }
};

module.exports = basicAuth;