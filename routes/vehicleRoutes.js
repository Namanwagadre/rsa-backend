const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const authMiddleware = require('../middleware/authMiddleware');


router.post('/add', authMiddleware, vehicleController.addVehicle);

module.exports = router;