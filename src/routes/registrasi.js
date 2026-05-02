const express = require('express');
const router = express.Router();
const registrasiController = require('../controller/registrasi');

// READ ALL
router.get('/', registrasiController.getAllRegistrasi);

// READ BY ID
router.get('/:id', registrasiController.getRegistrasiById);

// CREATE (public endpoint - no auth required)
router.post('/', registrasiController.createRegistrasi);

// UPDATE
router.put('/:id', registrasiController.updateRegistrasi);

// DELETE
router.delete('/:id', registrasiController.deleteRegistrasi);

module.exports = router;
