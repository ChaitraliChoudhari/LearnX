const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log('Attempting to connect to MongoDB... URI:', process.env.MONGO_URI ? 'Loaded' : 'Missing');
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (err) {
        console.error('Error connecting to MongoDB:', err.message);
        console.error('Full Error Details:', err);
        process.exit(1);
    }
};

module.exports = connectDB;
