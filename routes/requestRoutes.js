const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const authMiddleware = require('../middleware/authMiddleware');

// Route: POST /api/requests/create
router.post('/create', authMiddleware, requestController.createRequest);
// Route: PUT /api/requests/accept
router.put('/accept', authMiddleware, requestController.acceptRequest);
// Route: PUT /api/requests/complete
router.put('/complete', authMiddleware, requestController.completeRequest);
// Route: GET /api/requests/my-requests
// Dhyan dein: Yeh GET request hai!
router.get('/my-requests', authMiddleware, requestController.getMyRequests);

module.exports = router;