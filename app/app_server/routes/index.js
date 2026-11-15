
// CS-465 Module Three
// Travlr Getaways Public Website Routes

const express = require('express');
const router = express.Router();

// Import the traveler controller
const travelerController = require('../controllers/traveler');

// Route for the Travlr homepage
router.get('/', travelerController.index);

// Route for the Travel page
router.get('/travel', travelerController.travel);

// Export routes
module.exports = router;
