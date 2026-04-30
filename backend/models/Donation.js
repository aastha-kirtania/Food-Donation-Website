const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    donor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    food_type: { type: String, required: true },
    quantity: { type: String, required: true },
    latitude: { type: Number },
    longitude: { type: Number },
    address: { type: String },
    pickup_time: { type: String },
    target_receiver_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    priority: { type: String, enum: ['normal', 'urgent'], default: 'normal' },
    notes: { type: String },
    guest_donor_name: { type: String },
    guest_contact: { type: String },
    status: { type: String, enum: ['Available', 'Completed'], default: 'Available' },
    receiver_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Donation', donationSchema);
