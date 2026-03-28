const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const authMiddleware = require('../middleware/authMiddleware');

// Route: POST /api/requests/create
router.post('/create', authMiddleware, requestController.createRequest);
// Route: PUT /api/requests/accept
router.post('/accept', authMiddleware, requestController.acceptRequest);
// Route: PUT /api/requests/complete
router.post('/complete', authMiddleware, requestController.completeRequest);
// Route: GET /api/requests/my-requests
// Dhyan dein: Yeh GET request hai!
router.get('/my-requests', authMiddleware, requestController.getMyRequests);
// (Baaki routes ke sath isko bhi laga dein)
router.get('/pending', authMiddleware, requestController.getPendingRequests);
// Mechanic ki active requests laane ka rasta
router.get('/my-accepted', authMiddleware, requestController.getMyAcceptedRequests);
// Service History ka rasta
router.get('/history', authMiddleware, requestController.getHistory);
// Customer Live Tracking Route
router.get('/customer-active', authMiddleware, requestController.getCustomerActiveRequest);

module.exports = router;