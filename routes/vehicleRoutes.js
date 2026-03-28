const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const authMiddleware = require('../middleware/authMiddleware');

// Gaadi add karne ka raasta (Pehle se tha)
router.post('/add', authMiddleware, vehicleController.addVehicle);

// JADU: Apni gaadiyan fetch karne ka NAYA RAASTA
router.get('/', authMiddleware, vehicleController.getMyVehicles);

module.exports = router;