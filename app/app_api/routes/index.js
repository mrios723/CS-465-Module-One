
const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// JWT authentication middleware
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'],
    requestProperty: 'auth'
});

// Authentication endpoints
router.post('/register', (req, res, next) => {
    if (process.env.ALLOW_REGISTRATION !== 'true') {
        return res.status(403).json({
            message: 'Registration disabled'
        });
    }
    next();
}, authController.register);

router.post('/login', authController.login);

// Public endpoints
router.get('/trips', tripsController.tripsList);

router.get('/trips/:tripCode', tripsController.tripsReadOne);

// Protected administrative endpoints
router.post('/trips', auth, tripsController.tripsAddTrip);

router.put('/trips/:tripCode', auth, tripsController.tripsUpdateTrip);

router.delete('/trips/:tripCode', auth, tripsController.tripsDeleteTrip);

// Authentication error handling
router.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Valid authentication token required'
        });
    }
    next(err);
});

module.exports = router;
