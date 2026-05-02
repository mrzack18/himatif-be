const express = require('express');
const userController = require('../controller/users');
const authorize = require('../middleware/authorize');

const router = express.Router();

// READ - GET (Admin Only)
router.get('/', authorize(['admin', 'super_admin']), userController.getAllUsers);

// READ - GET BY ID (Authenticated - Owner/Admin check in controller)
router.get('/:id', userController.getUserById);

// CREATE - POST (Admin Only)
router.post('/', authorize(['admin', 'super_admin']), userController.createUsers);

// UPDATE - PUT (Authenticated - Owner/Admin check in controller)
router.put('/:id', userController.updateUsers)

// DELETE - DELETE (Admin Only)
router.delete('/:id', authorize(['admin', 'super_admin']), userController.deleteUsers)

module.exports = router;