const express = require('express');
const sequelize = require('./config/database');

// Import models
require('./models');

// Import routes
const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');

const app = express();

// Middleware
app.use(express.json());

// User APIs
app.use('/users', userRoutes);

// Bus APIs
app.use('/buses', busRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Bus Booking API is running');
});

// Database connection and server startup
const PORT = 3000;

const startServer = async () => {
    try {
        await sequelize.authenticate();

        console.log('MySQL connected successfully');

        await sequelize.sync();

        console.log('Tables synchronized successfully');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Unable to connect to database:', error.message);
    }
};

startServer();