const BASE_URL = 'http://localhost:5000/api';

export const loginUser = async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Login failed');
    }
    return res.json();
};

export const registerUser = async (userData) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Registration failed');
    }
    return res.json();
};

export const getAvailableDonations = async (token) => {
    const res = await fetch(`${BASE_URL}/donations`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to fetch available donations');
    return res.json();
};

export const getReceivers = async () => {
    const res = await fetch(`${BASE_URL}/receivers`);
    if (!res.ok) throw new Error('Failed to fetch receivers');
    return res.json();
};

export const getMyDonations = async (token) => {
    const res = await fetch(`${BASE_URL}/donations/my`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to fetch my donations');
    return res.json();
};

export const postDonation = async (token, donationData) => {
    const res = await fetch(`${BASE_URL}/donations`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(donationData)
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to post donation');
    }
    return res.json();
};

export const claimDonation = async (token, donationId) => {
    const res = await fetch(`${BASE_URL}/donations/${donationId}/claim`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to claim pickup');
    }
    return res.json();
};

export const deleteDonation = async (token, donationId) => {
    const res = await fetch(`${BASE_URL}/donations/${donationId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to delete donation');
    }
    return res.json();
};

export const getReceiverHistory = async (token) => {
    const res = await fetch(`${BASE_URL}/donations/receiver/history`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to fetch receiver history');
    return res.json();
};

export const getUrgentDonations = async () => {
    const res = await fetch(`${BASE_URL}/urgent`);
    if (!res.ok) throw new Error('Failed to fetch urgent donations');
    return res.json();
};

export const postUrgentDonation = async (donationData) => {
    const res = await fetch(`${BASE_URL}/urgent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData)
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to post urgent request');
    }
    return res.json();
};
