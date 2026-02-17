const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const eventsRouter = require('./routes/events');
const bookingsRouter = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/events', eventsRouter);
app.use('/api/bookings', bookingsRouter);

// Root Route
app.get('/', (req, res) => {
    res.send('Smart Event Booking API is running.');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
