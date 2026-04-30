import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postDonation, getReceivers } from '../api';
import './Donate.css';

const Donate = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    
    // Dynamic Food Donation State
    const [foodItems, setFoodItems] = useState([{ name: '', qty: '' }]);
    const [pickupAddress, setPickupAddress] = useState('');
    const [pickupTime, setPickupTime] = useState('');
    const [overallQty, setOverallQty] = useState('');
    const [agreeTerms, setAgreeTerms] = useState(false);
    
    // Target receiver
    const [receivers, setReceivers] = useState([]);
    const [targetReceiverId, setTargetReceiverId] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }
        
        const fetchReceivers = async () => {
            try {
                const data = await getReceivers();
                setReceivers(data);
            } catch (err) {
                console.error("Failed to load receivers:", err);
            }
        };
        fetchReceivers();
    }, []);

    const addFoodItem = () => setFoodItems([...foodItems, { name: '', qty: '' }]);
    
    const updateFoodItem = (idx, field, value) => {
        const newItems = [...foodItems];
        newItems[idx][field] = value;
        setFoodItems(newItems);
    };

    const removeFoodItem = (idx) => {
        const newItems = foodItems.filter((_, i) => i !== idx);
        setFoodItems(newItems);
    };

    const handleFoodSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        if (user.role !== 'Donor') {
            alert('Only registered Donors can post food. Please register as a Donor.');
            return;
        }
        if (!agreeTerms) {
            alert('Please agree to the terms by checking the box.');
            return;
        }

        // Validate items
        const validItems = foodItems.filter(item => item.name.trim() !== '');
        if (validItems.length === 0) {
            alert('Please add at least one food item.');
            return;
        }

        setIsSubmitting(true);
        try {
            // Join food names and inline quantities for the backend
            const combinedFoodType = validItems.map(item => `${item.name} (${item.qty})`).join(' + ');

            await postDonation(token, {
                food_type: combinedFoodType,
                quantity: overallQty || `${validItems.length} Items`,
                address: pickupAddress,
                pickup_time: pickupTime,
                target_receiver_id: targetReceiverId || null
            });
            setSuccessMessage("Thank you! Your surplus food donation has been successfully posted. Receivers will be notified.");
            setFoodItems([{ name: '', qty: '' }]);
            setPickupAddress('');
            setPickupTime('');
            setOverallQty('');
            setAgreeTerms(false);
            setTargetReceiverId('');
        } catch (error) {
            alert('Failed to post: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="donate-page">
            <div className="donate-header">
                <div className="container">
                    <h1 className="animate-fade-in">Post Surplus Food</h1>
                    <p className="animate-fade-in delay-100">Share exactly what you have, its quantity, and where to pick it up.</p>
                </div>
            </div>

            <div className="donate-content container mt-4">
                <div className="donate-form-container animate-on-scroll slide-up delay-200" style={{maxWidth: '700px', margin: '0 auto'}}>
                    <div className="donate-card food-card">
                        <h3>Donate Food Form</h3>
                        <p className="subtitle">Please provide the details below so NGOs can quickly pick up the food.</p>
                        
                        {!user && (
                            <div className="donate-auth-prompt mt-4">
                                <p>You must be signed in as a Donor to post food.</p>
                                <button onClick={() => navigate('/login')} className="btn btn-outline" style={{marginTop: '1rem'}}>Login or Register</button>
                            </div>
                        )}

                        {successMessage && user ? (
                            <div className="success-banner">
                                <span className="icon">🎉</span> {successMessage}
                                <br/><button className="btn btn-outline mt-4" onClick={() => setSuccessMessage('')}>Post Another Batch</button>
                            </div>
                        ) : (
                            user && (
                                <form onSubmit={handleFoodSubmit} className="donation-form mt-4">
                                    <div className="food-items-container">
                                        <label className="fw-bold mb-2 d-block">1. What is the food name and quantity?</label>
                                        {foodItems.map((item, idx) => (
                                            <div key={idx} className="dynamic-food-row">
                                                <input 
                                                    type="text" 
                                                    placeholder="Food Name (e.g. Veg Biryani)" 
                                                    value={item.name}
                                                    onChange={(e) => updateFoodItem(idx, 'name', e.target.value)}
                                                    required
                                                />
                                                <input 
                                                    type="text" 
                                                    placeholder="Quantity (e.g. 5kg, 10 bowls)" 
                                                    value={item.qty}
                                                    onChange={(e) => updateFoodItem(idx, 'qty', e.target.value)}
                                                    required
                                                />
                                                {foodItems.length > 1 && (
                                                    <button type="button" className="remove-item-btn" onClick={() => removeFoodItem(idx)}>×</button>
                                                )}
                                            </div>
                                        ))}
                                        <button type="button" className="add-item-btn mt-2" onClick={addFoodItem}>+ Add Another Item</button>
                                    </div>

                                    <div className="form-group mt-4">
                                        <label className="fw-bold mb-2 d-block">2. How much we have to share (Overall Quantity)</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g., Feeds ~20 people total" 
                                            value={overallQty}
                                            onChange={(e) => setOverallQty(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mt-4">
                                        <label className="fw-bold mb-2 d-block">3. What is the location?</label>
                                        <textarea 
                                            placeholder="Enter the complete pickup location..." 
                                            value={pickupAddress}
                                            onChange={(e) => setPickupAddress(e.target.value)}
                                            required
                                            rows="3"
                                        ></textarea>
                                    </div>

                                    <div className="form-group mt-3">
                                        <label className="fw-bold mb-2 d-block">4. When to pickup time?</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g., Today between 6 PM - 8 PM" 
                                            value={pickupTime}
                                            onChange={(e) => setPickupTime(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mt-4">
                                        <label className="fw-bold mb-2 d-block">5. Which NGO you want to donate? (Optional)</label>
                                        <select 
                                            value={targetReceiverId} 
                                            onChange={(e) => setTargetReceiverId(e.target.value)}
                                            className="form-control"
                                            style={{width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', fontSize: '1rem'}}
                                        >
                                            <option value="">Any NGO (Public / Open to Everyone)</option>
                                            {receivers.map(rngo => (
                                                <option key={rngo.id} value={rngo.id}>{rngo.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group mt-4 agree-terms-container" style={{display: 'flex', alignItems: 'flex-start', gap: '10px', backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '8px'}}>
                                        <input 
                                            type="checkbox" 
                                            id="agreeTerms" 
                                            checked={agreeTerms}
                                            onChange={(e) => setAgreeTerms(e.target.checked)}
                                            required
                                            style={{marginTop: '0.25rem', width: '20px', height: '20px', cursor: 'pointer'}}
                                        />
                                        <label htmlFor="agreeTerms" style={{marginBottom: 0, fontWeight: '500', cursor: 'pointer', lineHeight: '1.4'}}>
                                            I confirm that the food is safe, properly packed, and I agree to share it with the receiver.
                                        </label>
                                    </div>

                                    <button type="submit" className="btn btn-primary mt-4 w-100" style={{padding: '1rem', fontSize: '1.2rem'}} disabled={isSubmitting}>
                                        {isSubmitting ? 'Processing...' : 'Share Food with Receiver'}
                                    </button>
                                </form>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Donate;
