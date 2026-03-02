const express = require('express');
const router = express.Router();
const mechanicController = require('../controllers/mechanicController');
const authMiddleware = require('../middleware/authMiddleware');

// Route 1: Mechanic apni location update karega (PUT request)
router.put('/location', authMiddleware, mechanicController.updateLocation);

// Route 2: Customer nearby mechanics dhundhega (POST request)
router.post('/nearby', authMiddleware, mechanicController.findNearbyMechanics);

module.exports = router;