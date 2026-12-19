const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const connectToDatabase = require('../models/db');
const logger = require('../logger');

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const db = await connectToDatabase();
        const collection = db.collection('users');

        const existingUser = await collection.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ error: 'Email already exists' });
        }

        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(password, salt);

        const user = {
            firstName,
            lastName,
            email,
            password: hash,
            createdAt: new Date()
        };

        const result = await collection.insertOne(user);

        const authtoken = jwt.sign(
            { user: { id: result.insertedId.toString() } },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        logger.info('User registered successfully');

        res.json({ authtoken, email });
    } catch (e) {
        logger.error(e);
        return res.status(500).send('Internal server error');
    }
});


router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const db = await connectToDatabase();
        const collection = db.collection('users');
        const user = await collection.findOne({ email });

        if (!user || !(await bcryptjs.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const authtoken = jwt.sign(
            { user: { id: user._id.toString() } },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            authtoken,
            email: user.email,
            name: user.firstName
        });
    } catch (e) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
