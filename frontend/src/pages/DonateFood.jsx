import React, { useEffect, useState } from 'react';
import { getUrgentDonations, postUrgentDonation, claimDonation } from '../api';
import './DonateFood.css';

const DonateFood = () => {
    const [donations, setDonations] = useState([]);
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    
    const [formData, setFormData] = useState({
        food_name: '',
        quantity: '',
        location: '',
        donor_name: '',
        contact: '',
        priority: 'normal',
        notes: ''
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        if (storedUser && storedToken) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setToken(storedToken);
            // Auto-fill logged in user data
            setFormData(prev => ({
                ...prev,
                donor_name: parsedUser.name,
                contact: parsedUser.phone_number || ''
            }));
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await getUrgentDonations();
            setDonations(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.food_name || !formData.quantity || !formData.location) {
            setMessage('Please fill in all required fields (Food Name, Quantity, Location).');
            return;
        }

        setIsSubmitting(true);
        setMessage('');

        try {
            await postUrgentDonation({
                ...formData,
                donor_id: user ? user.id : null
            });
            setMessage('Instant request posted successfully! ⚡');
            // reset fields
            setFormData({
                food_name: '',
                quantity: '',
                location: '',
                donor_name: user ? user.name : '',
                contact: user && user.phone_number ? user.phone_number : '',
                priority: 'normal',
                notes: ''
            });
            fetchData();
        } catch (err) {
            setMessage(err.message || 'Error posting request.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAccept = async (id) => {
        if (!user) {
            alert("You must be logged in as a Receiver to accept requests.");
            return;
        }
        if (user.role !== 'Receiver') {
            alert("Only registered Receivers/NGOs can accept food requests.");
            return;
        }

        if (window.confirm("Accept this quick request?")) {
            try {
                await claimDonation(token, id);
                alert("Donation accepted successfully!");
                fetchData();
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const urgentDonations = donations.filter(d => d.priority === 'urgent');
    const normalDonations = donations.filter(d => d.priority !== 'urgent');

    return (
        <div className="urgent-page">
            <div className="urgent-header">
                <div className="container">
                    <h1>Donate Food ⚡</h1>
                    <p>Priority-based real-time coordination for surplus food.</p>
                </div>
            </div>

            <div className="urgent-container container">
                
                {/* 1. URGENT DONATIONS */}
                {urgentDonations.length > 0 && (
                    <div className="section urgent-section">
                        <h2>Urgent Requests ⚡</h2>
                        <div className="urgent-grid">
                            {urgentDonations.map(d => (
                                <div key={d.id} className="anti-card urgent-card pulse-border">
                                    <div className="anti-card-header">
                                        <span className="badge-urgent">⚡ URGENT</span>
                                        <span className="time">{new Date(d.createdAt || d.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                    </div>
                                    <h3>{d.food_type}</h3>
                                    <p><strong>Quantity:</strong> {d.quantity}</p>
                                    <p><strong>Location:</strong> {d.address}</p>
                                    <p><strong>Donor:</strong> {d.display_name} ({d.display_contact})</p>
                                    {d.notes && <p className="notes">📝 {d.notes}</p>}
                                    
                                    <button className="anti-btn mt-3" onClick={() => handleAccept(d.id)}>Accept Instantly</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="main-content-split">
                    {/* 2. NORMAL DONATIONS */}
                    <div className="section normal-section">
                        <h2>Nearby Requests</h2>
                        {normalDonations.length === 0 ? (
                            <p className="empty-state">No standard requests available right now.</p>
                        ) : (
                            <div className="urgent-grid column-grid">
                                {normalDonations.map(d => (
                                    <div key={d.id} className="anti-card normal-card">
                                        <div className="anti-card-header">
                                            <span className="badge-normal">Standard</span>
                                            <span className="time">{new Date(d.createdAt || d.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                        </div>
                                        <h4>{d.food_type}</h4>
                                        <p><strong>Quantity:</strong> {d.quantity}</p>
                                        <p><strong>Location:</strong> {d.address}</p>
                                        <p className="text-sm"><strong>Donor:</strong> {d.display_name}</p>
                                        
                                        <button className="anti-btn outline mt-3" onClick={() => handleAccept(d.id)}>Accept</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* 3. QUICK DONATION FORM */}
                    <div className="section form-section">
                        <div className="quick-form-card">
                            <h2>Quick Action Request</h2>
                            <p className="subtitle">Bypass standard registration. Alert NGOs instantly.</p>
                            
                            {message && <div className="anti-alert">{message}</div>}

                            <form onSubmit={handleSubmit} className="anti-form mt-4">
                                <div className="form-group mb-3">
                                    <label>Food Name *</label>
                                    <input type="text" name="food_name" value={formData.food_name} onChange={handleChange} required placeholder="e.g. 50 boxes of rice" />
                                </div>
                                <div className="form-group mb-3">
                                    <label>Total Quantity *</label>
                                    <input type="text" name="quantity" value={formData.quantity} onChange={handleChange} required placeholder="e.g. Feeds ~50 people" />
                                </div>
                                <div className="form-group mb-3">
                                    <label>Exact Location *</label>
                                    <input type="text" name="location" value={formData.location} onChange={handleChange} required placeholder="Pickup address" />
                                </div>
                                
                                <div className="form-row mb-3">
                                    <div className="form-group half">
                                        <label>Donor Name</label>
                                        <input type="text" name="donor_name" value={formData.donor_name} onChange={handleChange} disabled={!!user} placeholder="Your Name" />
                                    </div>
                                    <div className="form-group half">
                                        <label>Contact Info</label>
                                        <input type="text" name="contact" value={formData.contact} onChange={handleChange} disabled={!!user} placeholder="Phone Number" />
                                    </div>
                                </div>

                                <div className="form-group mb-3 priority-toggle">
                                    <label>Priority Level</label>
                                    <div className="toggle-group">
                                        <label className={`toggle-option ${formData.priority === 'normal' ? 'active' : ''}`}>
                                            <input type="radio" name="priority" value="normal" checked={formData.priority === 'normal'} onChange={handleChange} />
                                            Normal
                                        </label>
                                        <label className={`toggle-option urgent ${formData.priority === 'urgent' ? 'active' : ''}`}>
                                            <input type="radio" name="priority" value="urgent" checked={formData.priority === 'urgent'} onChange={handleChange} />
                                            ⚡ URGENT
                                        </label>
                                    </div>
                                </div>

                                <div className="form-group mb-4">
                                    <label>Additional Notes</label>
                                    <textarea name="notes" value={formData.notes} onChange={handleChange} rows="2" placeholder="Any special instructions for pickup?"></textarea>
                                </div>

                                <button type="submit" className={`anti-btn full-width ${formData.priority === 'urgent' ? 'urgent-btn' : ''}`} disabled={isSubmitting}>
                                    {isSubmitting ? 'Processing...' : 'Send Instant Request ⚡'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DonateFood;
