import React from 'react';
import { Link } from 'react-router-dom';
import './Programs.css';

const Programs = () => {
  return (
    <section className="programs-section container">
      <div className="programs-header text-center animate-fade-in">
        <h2>We've reimagined how food reaches communities</h2>
        <p>Using innovative technology to track, deliver, and verify every donation.</p>
      </div>

      <div className="programs-grid grid grid-cols-2">
        {/* Donor Program Card */}
        <div className="program-card animate-fade-in delay-100">
          <div className="program-image donor-bg"></div>
          <div className="program-content">
            <h3>For Food Donors</h3>
            <p>Post surplus food from your restaurant, event, or household. Reduce wastage and support community welfare seamlessly.</p>
            <ul className="program-features">
              <li>✓ Effortless donation posting</li>
              <li>✓ Real-time matching</li>
              <li>✓ Impact tracking</li>
            </ul>
            <Link to="/donate" className="btn btn-outline mt-4">Start Donating</Link>
          </div>
        </div>

        {/* NGO Program Card */}
        <div className="program-card animate-fade-in delay-200">
          <div className="program-image ngo-bg"></div>
          <div className="program-content">
            <h3>For NGOs & Volunteers</h3>
            <p>Find nearby available food donations. Request pickups and distribute nutritious meals to those who need it most.</p>
            <ul className="program-features">
              <li>✓ Location-based listings</li>
              <li>✓ Instant pickup requests</li>
              <li>✓ Centralized coordination</li>
            </ul>
            <Link to="/dashboard" className="btn btn-outline mt-4">Find Food</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
