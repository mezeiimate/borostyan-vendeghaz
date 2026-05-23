const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authGuard = require('../middlewares/authMiddleware'); // Figyelj az 's' betűre!

// Foglalások listázása
router.get('/reservations', authGuard, adminController.getReservations);

// Foglalás státuszának módosítása
router.put('/reservations/:id/status', authGuard, adminController.updateStatus);

const settingsController = require('../controllers/settingsController');

// Beállítások kezelése
router.get('/config', authGuard, settingsController.getAdminConfig);
router.put('/settings/update', authGuard, settingsController.updateSetting);
router.put('/age-policies/:id', authGuard, settingsController.updateAgePolicy);

// Lezárások kezelése
router.post('/closed-dates', authGuard, settingsController.closeDates);
router.delete('/closed-dates/:id', authGuard, settingsController.deleteClosedDate);

module.exports = router;