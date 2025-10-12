const express = require('express');
const router = express.Router();
const pengurusController = require('../controller/pengurus');
const uploadTo = require('../middleware/multer');

// Middleware upload khusus folder pengurus
const uploadPengurus = uploadTo('pengurus');

// READ ALL
router.get('/', pengurusController.getAllPengurus);

// READ BY ID
router.get('/:id', pengurusController.getPengurusById);

// CREATE (dengan upload foto)
router.post('/', uploadPengurus.single('foto'), pengurusController.createPengurus);

// UPDATE (dengan upload foto)
router.put('/:id', uploadPengurus.single('foto'), pengurusController.updatePengurus);

// DELETE
router.delete('/:id', pengurusController.deletePengurus);

module.exports = router;
