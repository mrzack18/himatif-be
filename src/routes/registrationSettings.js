const express = require('express');
const router = express.Router();
const registrationSettingsController = require('../controller/registrationSettings');

// GET Settings (protected - will be protected by middleware in index.js)
router.get('/', registrationSettingsController.getSettings);

// UPDATE Settings (protected - will be protected by middleware in index.js)
router.put('/', registrationSettingsController.updateSettings);

// CHECK Status (public endpoint)
router.get('/status', registrationSettingsController.checkStatus);

module.exports = router;
