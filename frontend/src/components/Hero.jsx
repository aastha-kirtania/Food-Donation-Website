import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-blob shape-1"></div>
        <div className="gradient-blob shape-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-badge animate-fade-in">Zomato Giveback Initiative Inspired</span>
          <h1 className="hero-title animate-fade-in delay-100">
            Making India <br/>
            <span className="text-highlight">Malnutrition Free</span>
          </h1>
          <p className="hero-description animate-fade-in delay-200">
            Powered by millions with one bold vision. We connect surplus food from restaurants and events to NGOs and volunteers, ending hunger meal by meal.
          </p>
          <div className="hero-buttons animate-fade-in delay-300">
            <Link to="/DonateFood" className="btn btn-primary btn-lg">Donate Food Now</Link>
          </div>
        </div>
        
        <div className="hero-image-wrapper animate-fade-in delay-200">
          <div className="hero-poster-container">
             <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Volunteers serving food" className="hero-poster-image" />
             <div className="poster-stats-overlay">
                <h3>23 Cr+</h3>
                <p>Meals Served</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
