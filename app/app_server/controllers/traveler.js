
// CS-465 Module Three
// Travlr Getaways Traveler Controller

// Import the trip data from JSON
const trips = require('../data/trips.json');

// Render the Travlr homepage
const index = (req, res) => {
    res.render('index', {
        title: 'Travlr Getaways'
    });
};

// Render the Travel page with dynamic trip data
const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways - Travel',
        trips: trips
    });
};

// Export both controller functions
module.exports = {
    index,
    travel
};
