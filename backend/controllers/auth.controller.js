const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middlewares/auth.middleware');

const register = async (req, res) => {
    const { name, email, password, role, phone_number } = req.body;
    try {
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "User already exists with this email." });
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const user = new User({
            name, email, password: hashedPassword, role, phone_number
        });
        
        await user.save();
        
        const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user._id, name, role, email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password." });
        
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ message: "Invalid email or password." });
        
        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getReceivers = async (req, res) => {
    try {
        const receivers = await User.find({ role: 'Receiver' }).select('_id name email').sort({ name: 1 });
        const formatted = receivers.map(r => ({ id: r._id, name: r.name, email: r.email }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { register, login, getReceivers };
