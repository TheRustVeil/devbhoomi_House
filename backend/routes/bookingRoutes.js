const express = require('express');
const router = express.Router();
const {
    createBookingRequest,
    getRenterBookings,
    getOwnerBookingRequests,
    approveBookingRequest,
    rejectBookingRequest
} = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const { isOwner, isRenter } = require('../middleware/roleMiddleware');

// Renter-only routes
router.post('/', authMiddleware, isRenter, createBookingRequest);
router.get('/renter/my-bookings', authMiddleware, isRenter, getRenterBookings);

// Owner-only routes
router.get('/owner/requests', authMiddleware, isOwner, getOwnerBookingRequests);
router.put('/approve/:id', authMiddleware, isOwner, approveBookingRequest);
router.put('/reject/:id', authMiddleware, isOwner, rejectBookingRequest);

module.exports = router;
