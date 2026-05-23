const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

router.get('/config', publicController.getConfig);
router.post('/check-availability', publicController.checkAvailability);
router.post('/book', publicController.bookReservation);

module.exports = router;