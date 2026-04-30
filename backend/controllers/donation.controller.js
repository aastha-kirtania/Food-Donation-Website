const Donation = require('../models/Donation');
const User = require('../models/User');

const getAvailableDonations = async (req, res) => {
    try {
        // Find donations that are Available, and (either no target_receiver_id or it matches current user)
        const donations = await Donation.find({
            status: 'Available',
            $or: [{ target_receiver_id: null }, { target_receiver_id: req.user.id }]
        })
        .populate('donor_id', 'name phone_number')
        .sort({ createdAt: -1 });

        // Format to match frontend expectations (add donor_name, donor_phone)
        const formatted = donations.map(d => ({
            id: d._id,
            ...d._doc,
            donor_name: d.donor_id ? d.donor_id.name : (d.guest_donor_name || 'Anonymous'),
            donor_phone: d.donor_id ? d.donor_id.phone_number : (d.guest_contact || 'N/A')
        }));

        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getMyDonations = async (req, res) => {
    try {
        const donations = await Donation.find({ donor_id: req.user.id })
            .populate('receiver_id', 'name phone_number')
            .sort({ createdAt: -1 });
            
        const formatted = donations.map(d => ({
            id: d._id,
            ...d._doc,
            receiver_name: d.receiver_id ? d.receiver_id.name : null,
            receiver_phone: d.receiver_id ? d.receiver_id.phone_number : null
        }));

        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const postDonation = async (req, res) => {
    if (req.user.role !== 'Donor') return res.status(403).json({ message: "Only Donors can post donations." });
    
    const { food_type, quantity, address, pickup_time, latitude, longitude, target_receiver_id } = req.body;
    try {
        const donation = new Donation({
            donor_id: req.user.id,
            food_type, quantity, address, pickup_time, latitude, longitude, target_receiver_id
        });
        await donation.save();
        res.json({ id: donation._id, message: "Donation posted successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteDonation = async (req, res) => {
    if (req.user.role !== 'Donor') return res.status(403).json({ message: "Only Donors can delete donations." });
    
    try {
        const donation = await Donation.findOne({ _id: req.params.id, donor_id: req.user.id });
        if (!donation) return res.status(404).json({ message: "Donation not found or not authorized." });
        
        // Allow deletion only if it's still 'Available' to prevent deleting history of completed ones
        if (donation.status !== 'Available') {
            return res.status(400).json({ message: "Cannot delete a donation that has already been claimed." });
        }
        
        await Donation.deleteOne({ _id: req.params.id });
        res.json({ message: "Donation deleted successfully." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const putDonation = async (req, res) => {
    if (req.user.role !== 'Donor') return res.status(403).json({ message: "Only Donors can update donations." });
    
    const { food_type, quantity, address, pickup_time, latitude, longitude, target_receiver_id } = req.body;
    try {
        // PUT replaces the entire resource fields (except immutable ones)
        const donation = await Donation.findOneAndUpdate(
            { _id: req.params.id, donor_id: req.user.id, status: 'Available' },
            { food_type, quantity, address, pickup_time, latitude, longitude, target_receiver_id },
            { new: true, runValidators: true }
        );
        if (!donation) return res.status(404).json({ message: "Donation not found, already claimed, or not authorized." });
        res.json({ message: "Donation completely updated successfully!", donation });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const patchDonation = async (req, res) => {
    if (req.user.role !== 'Donor') return res.status(403).json({ message: "Only Donors can update donations." });
    
    try {
        // PATCH only updates the fields provided in req.body
        const updateFields = {};
        const allowedFields = ['food_type', 'quantity', 'address', 'pickup_time', 'latitude', 'longitude', 'target_receiver_id', 'notes', 'priority'];
        for (const key of Object.keys(req.body)) {
            if (allowedFields.includes(key)) {
                updateFields[key] = req.body[key];
            }
        }

        const donation = await Donation.findOneAndUpdate(
            { _id: req.params.id, donor_id: req.user.id, status: 'Available' },
            { $set: updateFields },
            { new: true, runValidators: true }
        );
        if (!donation) return res.status(404).json({ message: "Donation not found, already claimed, or not authorized." });
        res.json({ message: "Donation partially updated successfully!", donation });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const claimDonation = async (req, res) => {
    if (req.user.role !== 'Receiver') return res.status(403).json({ message: "Only Receivers can claim donations." });
    
    try {
        const donation = await Donation.findOneAndUpdate(
            { _id: req.params.id, status: 'Available' },
            { status: 'Completed', receiver_id: req.user.id },
            { new: true }
        );
        
        if (!donation) return res.status(400).json({ message: "Donation is no longer available." });
        res.json({ message: "Donation successfully claimed for pickup!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getReceiverHistory = async (req, res) => {
    if (req.user.role !== 'Receiver') return res.status(403).json({ message: "Requires Receiver privileges." });
    
    try {
        const donations = await Donation.find({ receiver_id: req.user.id, status: 'Completed' })
            .populate('donor_id', 'name phone_number')
            .sort({ createdAt: -1 });
            
        const formatted = donations.map(d => ({
            id: d._id,
            ...d._doc,
            donor_name: d.donor_id ? d.donor_id.name : (d.guest_donor_name || 'Anonymous'),
            donor_phone: d.donor_id ? d.donor_id.phone_number : (d.guest_contact || 'N/A')
        }));

        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getUrgentDonations = async (req, res) => {
    try {
        const donations = await Donation.find({ status: 'Available' })
            .populate('donor_id', 'name phone_number')
            .sort({ priority: -1, createdAt: -1 });

        const formatted = donations.map(r => ({
            id: r._id,
            ...r._doc,
            display_name: r.donor_id ? r.donor_id.name : (r.guest_donor_name || 'Anonymous'),
            display_contact: r.donor_id ? r.donor_id.phone_number : (r.guest_contact || 'N/A')
        })).sort((a, b) => {
            if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
            if (b.priority === 'urgent' && a.priority !== 'urgent') return 1;
            return 0;
        });

        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const postUrgentDonation = async (req, res) => {
    const { food_name, quantity, location, donor_name, contact, priority, notes, donor_id } = req.body;
    try {
        const parsedPriority = priority === 'urgent' ? 'urgent' : 'normal';
        const finalDonorId = donor_id ? donor_id : null;
        
        const donation = new Donation({
            donor_id: finalDonorId,
            food_type: food_name,
            quantity,
            address: location,
            priority: parsedPriority,
            notes,
            guest_donor_name: donor_name,
            guest_contact: contact
        });
        await donation.save();
        res.json({ id: donation._id, message: "Instant request posted successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getAvailableDonations,
    getMyDonations,
    postDonation,
    deleteDonation,
    claimDonation,
    getReceiverHistory,
    getUrgentDonations,
    postUrgentDonation,
    putDonation,
    patchDonation
};
