const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const { verifyUserAccessToken } = require('../middleware/userAuthMiddleware');
const { verifyAdminAccessToken } = require('../middleware/adminAuthMiddleware');

const verifyAdminOrManager = (req, res, next) => {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'manager')) {
        return res.status(403).json({ success: false, message: 'Forbidden. Admin access required.' });
    }
    next();
};

const markAdminAddress = (req, res, next) => {
    req.isAdminAddressAction = true;
    next();
};

// Admin address routes (manage addresses on behalf of a target user)
router.use('/admin', verifyAdminAccessToken, verifyAdminOrManager, markAdminAddress);
router.get('/admin/:uid', addressController.getUserAddresses);
router.post('/admin/:uid', addressController.createAddress);
router.put('/admin/:uid/:addressID', addressController.updateAddress);
router.delete('/admin/:uid/:addressID', addressController.deleteAddress);
router.put('/admin/:uid/:addressID/set-default', addressController.setDefaultAddress);

// All routes require authentication
router.use(verifyUserAccessToken);

// Address routes
router.post('/', addressController.createAddress);
router.get('/', addressController.getUserAddresses);
router.get('/:addressID', addressController.getAddressById);
router.put('/:addressID', addressController.updateAddress);
router.delete('/:addressID', addressController.deleteAddress);
router.put('/:addressID/set-default', addressController.setDefaultAddress);

module.exports = router;
