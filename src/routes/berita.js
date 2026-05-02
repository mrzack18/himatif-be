const express = require('express');
const router = express.Router();
const beritaController = require('../controller/berita');
const uploadTo = require('../middleware/multer');
const authorize = require('../middleware/authorize');

// Middleware upload khusus folder berita
const uploadBerita = uploadTo('berita');

// GET semua berita
router.get('/', beritaController.getAllBerita);

// GET berita by ID
router.get('/:id', beritaController.getBeritaById);

// GET berita by slug
router.get("/slug/:slug", beritaController.getBeritaBySlug);

// CREATE (dengan upload foto)
router.post('/', authorize(['admin', 'informasi']), uploadBerita.single('foto'), beritaController.createBerita);

// UPDATE (dengan upload foto)
router.post('/:id', authorize(['admin', 'informasi']), uploadBerita.single('foto'), beritaController.updateBerita);

// DELETE
router.delete('/:id', authorize(['admin', 'informasi']), beritaController.deleteBerita);

module.exports = router;
