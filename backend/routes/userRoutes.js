const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Mental Health API!' });
});

router.post('/register', async (req, res) => {
    const { username, email, password, phone, street, city, state, country } = req.body;

    if (!username || !email || !password || !phone || !street || !city || !state || !country) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);
        
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            phone,
            street,
            city,
            state,
            country,
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        console.error("Error during registration:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        console.log(`Attempting to login user: ${username}`);
        const user = await User.findOne({ username });
        console.log(`User found: ${user}`);

        if (user && await bcryptjs.compare(password, user.password)) {
            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.json({ token, userId: user._id });
        } else {
            res.status(401).json({ error: 'Invalid username or password' });
        }
    } catch (error) {
        console.error("Error during login:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// router.get('/users', async (req, res) => {
//     try {
//         const users = await User.find();
//         res.json(users);
//     } catch (error) {
//         console.error("Error fetching users:", error);
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });

router.get('/users', async (req, res) => {
    try {
        const { _ids } = req.query;
        if (!_ids) {
            return res.status(400).json({ error: 'User IDs are required' });
        }

        const userIds = _ids.split(',');
        const users = await User.find({ '_id': { $in: userIds } });

        if (!users) {
            return res.status(404).json({ error: 'Users not found' });
        }

        const userMap = users.reduce((acc, user) => {
            acc[user._id] = user.username;
            return acc;
        }, {});

        res.json(userMap);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
