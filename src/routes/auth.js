const express = require('express');
const authController = require('../controller/auth');
const router = express.Router();

// LOGIN - POST
router.post('/login', authController.loginUser);

module.exports = router;
