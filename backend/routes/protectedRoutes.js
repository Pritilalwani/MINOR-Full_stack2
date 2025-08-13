const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware');

router.get('/protected-route', authenticateToken, (req, res) => {
    res.json({ message: 'This is a protected route', user: req.user });
});

router.get('/user-data', authenticateToken, async (req, res) => {
    try {
        res.json({ message: 'User data fetched successfully!', userId: req.user.userId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while fetching user data.' });
    }
});

module.exports = router;
