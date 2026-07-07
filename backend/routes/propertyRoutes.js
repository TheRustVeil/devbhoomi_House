const express = require('express');
const router = express.Router();
const {
    addProperty,
    updateProperty,
    deleteProperty,
    getAllProperties,
    getSinglePropertyById,
    getOwnerProperties
} = require('../controllers/propertyController');
const authMiddleware = require('../middleware/authMiddleware');
const { isOwner } = require('../middleware/roleMiddleware');

// Public routes (renters browsing properties)
router.get('/', getAllProperties);

// Owner-only routes (defined before '/:id' so they are not captured by it)
router.get('/owner/my-properties', authMiddleware, isOwner, getOwnerProperties);
router.post('/', authMiddleware, isOwner, addProperty);
router.put('/:id', authMiddleware, isOwner, updateProperty);
router.delete('/:id', authMiddleware, isOwner, deleteProperty);

// Public single-property lookup
router.get('/:id', getSinglePropertyById);

module.exports = router;
