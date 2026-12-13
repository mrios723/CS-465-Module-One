require('dotenv').config();
const passport = require('passport');
var cors = require('cors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
// Import the Travlr MVC routes
var travelerRouter = require('./app_server/routes/index');
require('./app_api/db');
require('./app_api/config/passport');
const apiRouter = require('./app_api/routes/index');
var app = express();
app.use(passport.initialize());
app.use(cors({
  origin: 'http://localhost:4200'
}));

// Configure Handlebars view engine
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Serve static files without overriding the homepage
app.use(express.static(path.join(__dirname, 'public'), {
  index: false
}));

// Register the Travlr public website routes
app.use('/', travelerRouter);

// Keep existing Express users route
app.use('/users', usersRouter);
app.use('/api', apiRouter);
// Initialize MongoDB connection
require('./app_api/db');
require('./app_api/config/passport');

module.exports = app;
