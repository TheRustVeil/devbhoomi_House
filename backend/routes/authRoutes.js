const express = require('express');
const router = express.Router();
const {
    registerRenter,
    registerOwner,
    registerAdmin,
    loginUser
} = require('../controllers/authController');

// Public authentication routes
router.post('/register/renter', registerRenter);
router.post('/register/owner', registerOwner);
router.post('/register/admin', registerAdmin);
router.post('/login', loginUser);

module.exports = router;
