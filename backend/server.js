const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const donationRoutes = require('./routes/donation.routes');

const app = express();

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Online Food Donation API is running (MongoDB MVC).' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
// Alias for receivers to avoid changing frontend completely if missed, but we will change frontend too.
app.use('/api/receivers', require('./routes/auth.routes')); // will match /api/receivers/receivers though. Let's just do app.get

const { getReceivers } = require('./controllers/auth.controller');
app.get('/api/receivers', getReceivers);

// Also we had urgent in donations, wait: frontend calls `/api/urgent`
const { getUrgentDonations, postUrgentDonation } = require('./controllers/donation.controller');
app.get('/api/urgent', getUrgentDonations);
app.post('/api/urgent', postUrgentDonation);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
