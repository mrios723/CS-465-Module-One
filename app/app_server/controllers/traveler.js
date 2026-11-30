
const apiUrl = 'http://localhost:3000/api/trips';

// Render the Travlr homepage
const index = (req, res) => {
    res.render('index', {
        title: 'Travlr Getaways'
    });
};

// Retrieve trips from the REST API
const travel = async (req, res) => {
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways - Travel',
            trips: trips
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Unable to retrieve trips');
    }
};

// Export controller functions
module.exports = {
    index,
    travel
};

