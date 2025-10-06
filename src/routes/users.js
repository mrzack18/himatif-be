const express = require('express');

const userController = require('../controller/users');  

const router = express.Router();

// READ - GET
router.get('/', userController.getAllUsers);

// READ - GET BY ID
router.get('/:id', userController.getUserById);

// CREATE - POST
router.post('/', userController.createUsers);

// UPDATE - PUT
router.put('/:id', userController.updateUsers)

// DELETE - DELETE
router.delete('/:id', userController.deleteUsers)

module.exports = router;