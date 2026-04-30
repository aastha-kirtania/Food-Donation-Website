const mongoose = require('mongoose');
require('dotenv').config();

const DB_URI = process.env.DB_URI || 'mongodb://127.0.0.1:27017/food_donation';

const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to MongoDB: ${DB_URI}`);
    } catch (error) {
        console.error("Critical Database Initialization Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
