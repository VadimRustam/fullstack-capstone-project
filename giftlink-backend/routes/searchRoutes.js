const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

router.get('/', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection('gifts');
        const { name, category, condition, age_years } = req.query;

        const query = {};

        if (name && name.trim() !== '') {
            query.name = { $regex: name, $options: 'i' };
        }

        if (category) {
            query.category = category;
        }

        if (condition) {
            query.condition = condition;
        }

        if (age_years) {
            query.age_years = { $lte: Number(age_years) };
        }

        const gifts = await collection.find(query).toArray();
        res.json(gifts);
    } catch (e) {
        console.error('Error searching gifts:', e);
        res.status(500).send('Error searching gifts');
    }
});

module.exports = router;
