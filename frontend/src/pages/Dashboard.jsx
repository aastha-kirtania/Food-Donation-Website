import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAvailableDonations, getMyDonations, getReceiverHistory, claimDonation, deleteDonation } from '../api';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const [donations, setDonations] = useState([]);
    const [receiverHistory, setReceiverHistory] = useState([]);
    const [receiverTab, setReceiverTab] = useState('available'); // 'available' or 'history'



    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        if (!storedUser || !storedToken) {
            navigate('/login');
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setToken(storedToken);

        fetchData(parsedUser.role, storedToken);
    }, [navigate]);

    const fetchData = async (role, authToken) => {
        try {
            if (role === 'Donor') {
                const data = await getMyDonations(authToken);
                setDonations(data);
            } else if (role === 'Receiver') {
                const available = await getAvailableDonations(authToken);
                setDonations(available);
                const history = await getReceiverHistory(authToken);
                setReceiverHistory(history);
            }
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        }
    };



    const handleClaimPickup = async (donationId) => {
        if (!window.confirm("Are you sure you want to claim and pick up this donation?")) return;

        try {
            await claimDonation(token, donationId);
            alert("Donation claimed successfully! The donor has been notified.");
            fetchData(user.role, token);
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteDonation = async (donationId) => {
        if (!window.confirm("Are you sure you want to delete this available donation?")) return;

        try {
            await deleteDonation(token, donationId);
            alert("Donation deleted successfully.");
            fetchData(user.role, token);
        } catch (error) {
            alert(error.message);
        }
    };

    if (!user) return <div className="loading">Loading...</div>;

    return (
        <div className="dashboard-page">
            <div className="dashboard-header animate-fade-in">
                <div className="container">
                    <h1>Welcome, {user.name}</h1>
                    <p>Role: {user.role}</p>
                    <button className="btn btn-outline-light mt-2" onClick={() => {
                        localStorage.clear();
                        navigate('/login');
                    }}>Logout</button>
                </div>
            </div>

            <div className="dashboard-content container">
                <div className="dashboard-sidebar animate-slide-right">
                    {user.role === 'Donor' ? (
                        <>
                            <div className="quick-action-card bg-primary text-white" style={{ marginBottom: '2rem' }}>
                                <h3>Your Impact Status</h3>
                                <p className="mt-2">Total Posts: <strong>{donations.length}</strong></p>
                                <p>NGOs Helped: <strong>{new Set(donations.filter(d => d.receiver_name).map(d => d.receiver_name)).size}</strong></p>
                                <p className="mt-2 small-text">Your Dashboard history securely stores exactly what you donated and which NGO picked it up.</p>
                            </div>
                        </>
                    ) : (
                        <div className="quick-action-card bg-primary text-white">
                            <h3>Impact Dashboard</h3>
                            <p className="mt-2">Total Completed Pickups: <strong>{receiverHistory.length}</strong></p>
                            <p>Available around you: <strong>{donations.length}</strong></p>
                            <div className="mt-4">
                                <p className="small-text">Promptly picking up food guarantees better quality and minimizes wastage.</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="dashboard-main animate-fade-in delay-200">

                    {user.role === 'Receiver' && (
                        <div className="dashboard-tabs">
                            <button className={`tab-btn ${receiverTab === 'available' ? 'active' : ''}`} onClick={() => setReceiverTab('available')}>
                                Available Pickups ({donations.length})
                            </button>
                            <button className={`tab-btn ${receiverTab === 'history' ? 'active' : ''}`} onClick={() => setReceiverTab('history')}>
                                My History ({receiverHistory.length})
                            </button>
                        </div>
                    )}

                    <h2>
                        {user.role === 'Donor' ? 'Your Recent Donations' :
                            (receiverTab === 'available' ? 'Available Food Deliveries' : 'Your Pickup History')}
                    </h2>

                    <div className="donations-grid">
                        {user.role === 'Donor' && donations.length === 0 && <p>You haven't posted any donations yet.</p>}

                        {user.role === 'Donor' && donations.map(item => (
                            <div key={item.id} className="donation-card">
                                <div className="card-header">
                                    <span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span>
                                    <span className="timestamp">{new Date(item.createdAt || item.created_at).toLocaleDateString()}</span>
                                </div>
                                <h3>{item.food_type}</h3>
                                <p><strong>Quantity:</strong> {item.quantity}</p>
                                <p><strong>Location:</strong> {item.address}</p>

                                {item.status !== 'Available' && item.receiver_name && (
                                    <div className="contact-info mt-2 p-2">
                                        <p className="mb-0 text-sm"><strong>Pickup by:</strong> {item.receiver_name}</p>
                                        <p className="mb-0 text-sm"><strong>Contact:</strong> {item.receiver_phone || 'N/A'}</p>
                                    </div>
                                )}
                                
                                {item.status === 'Available' && (
                                    <button className="btn btn-outline-light mt-4" style={{borderColor: 'red', color: 'red'}} onClick={() => handleDeleteDonation(item.id)}>Delete Donation</button>
                                )}
                            </div>
                        ))}

                        {user.role === 'Receiver' && receiverTab === 'available' && (
                            donations.length === 0 ? <p>No food available globally right now. Check back soon!</p> :
                                donations.map(item => (
                                    <div key={item.id} className="donation-card" style={item.target_receiver_id === user.id ? {border: '2px solid var(--primary)'} : {}}>
                                        <div className="card-header">
                                            <span className={`status-badge ${item.target_receiver_id === user.id ? 'completed' : 'available'}`}>
                                                {item.target_receiver_id === user.id ? '⭐ Direct Request' : 'Available'}
                                            </span>
                                            <span className="timestamp">{new Date(item.createdAt || item.created_at).toLocaleDateString()}</span>
                                        </div>
                                        
                                        {item.target_receiver_id === user.id && (
                                            <div style={{backgroundColor: '#e8f5e9', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', color: '#2e7d32', border: '1px solid #c8e6c9'}}>
                                                <strong>🔔 A Donor has specifically chosen your NGO for this food. Do you want to accept this request?</strong>
                                            </div>
                                        )}
                                        
                                        <h3>{item.food_type}</h3>
                                        <p><strong>Quantity:</strong> {item.quantity}</p>
                                        <p><strong>Location:</strong> {item.address}</p>
                                        <p><strong>Donor:</strong> {item.donor_name || 'Anonymous'}</p>

                                        <button className="btn btn-primary mt-4" onClick={() => handleClaimPickup(item.id)}>Claim & Pickup</button>
                                    </div>
                                ))
                        )}

                        {user.role === 'Receiver' && receiverTab === 'history' && (
                            receiverHistory.length === 0 ? <p>You haven't accepted any pickups yet.</p> :
                                receiverHistory.map(item => (
                                    <div key={item.id} className="donation-card history-card">
                                        <div className="card-header">
                                            <span className={`status-badge completed`}>Completed</span>
                                            <span className="timestamp">{new Date(item.createdAt || item.created_at).toLocaleDateString()}</span>
                                        </div>
                                        <h3>{item.food_type}</h3>
                                        <p><strong>Quantity:</strong> {item.quantity}</p>
                                        <p><strong>Pickup Location:</strong> {item.address}</p>
                                        <div className="contact-info mt-2 p-2">
                                            <p className="mb-0 text-sm"><strong>Donor:</strong> {item.donor_name || 'Anonymous'}</p>
                                            <p className="mb-0 text-sm"><strong>Contact:</strong> {item.donor_phone || 'N/A'}</p>
                                        </div>
                                    </div>
                                ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
