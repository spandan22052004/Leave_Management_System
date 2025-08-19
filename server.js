// server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const employeeRoutes = require('./routes/employeeRoutes.js');
const leaveRoutes = require('./routes/leaveRoutes.js');

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// MongoDB connection URI from .env file
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/leave_management';

mongoose.connect(mongoURI)
.then(() => {
    console.log('MongoDB Connected');
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});


//Middleware
app.use('/api/employee', employeeRoutes);
app.use('/api/leaves',leaveRoutes);




// Example route (test route)
app.get('/', (req, res) => {
    res.send('Leave Management API is running');
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
