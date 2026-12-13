
const passport = require('passport');
const User = require('../models/users');

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password ||
        typeof password !== 'string' ||
        password.length < 12) {
        return res.status(400).json({
            message: 'Name, email and password of at least 12 characters required'
        });
    }

    try {
        const user = new User({
            name: name,
            email: email
        });

        user.setPassword(password);

        await user.save();

        return res.status(201).json({
            token: user.generateJwt()
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'Email and password required'
        });
    }

    passport.authenticate('local', {
        session: false
    }, (err, user, info) => {

        if (err) {
            return res.status(500).json({
                message: 'Authentication failed'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        return res.status(200).json({
            token: user.generateJwt()
        });

    })(req, res);
};

module.exports = {
    register,
    login
};
