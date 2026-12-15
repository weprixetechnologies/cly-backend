const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyUserAccessToken } = require('../middleware/userAuthMiddleware');
const { verifyAdminAccessToken } = require('../middleware/adminAuthMiddleware');

const verifyAdminOrManager = (req, res, next) => {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'manager')) {
        return res.status(403).json({ success: false, message: 'Forbidden. Admin access required.' });
    }
    next();
};

const markAdminCart = (req, res, next) => {
    req.isAdminCartAction = true;
    next();
};

// Admin cart routes (manage cart on behalf of a target user)
router.use('/admin', verifyAdminAccessToken, verifyAdminOrManager, markAdminCart);
router.get('/admin/:uid', cartController.getCart);
router.post('/admin/:uid/add', cartController.addToCart);
router.put('/admin/:uid/item/:productID', cartController.updateCartItem);
router.delete('/admin/:uid/item/:productID', cartController.removeCartItem);
router.delete('/admin/:uid/clear', cartController.clearCart);

router.use(verifyUserAccessToken);

// Cart routes by user id
router.get('/:uid', cartController.getCart);
router.post('/:uid/add', cartController.addToCart);
router.put('/:uid/item/:productID', cartController.updateCartItem);
router.delete('/:uid/item/:productID', cartController.removeCartItem);
router.delete('/:uid/clear', cartController.clearCart);
router.post('/:uid/checkout', cartController.checkout);

module.exports = router;



