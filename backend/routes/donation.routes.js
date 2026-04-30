const express = require('express');
const router = express.Router();
const {
    getAvailableDonations,
    getMyDonations,
    postDonation,
    deleteDonation,
    claimDonation,
    getReceiverHistory,
    getUrgentDonations,
    postUrgentDonation,
    putDonation,
    patchDonation
} = require('../controllers/donation.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

router.get('/', authenticateToken, getAvailableDonations);
router.post('/', authenticateToken, postDonation);
router.get('/my', authenticateToken, getMyDonations);
router.put('/:id', authenticateToken, putDonation);
router.patch('/:id', authenticateToken, patchDonation);
router.delete('/:id', authenticateToken, deleteDonation);
router.post('/:id/claim', authenticateToken, claimDonation); // Changed from /accept to /claim
router.get('/receiver/history', authenticateToken, getReceiverHistory);

// Urgent routes
router.get('/urgent', getUrgentDonations);
router.post('/urgent', postUrgentDonation);

module.exports = router;
