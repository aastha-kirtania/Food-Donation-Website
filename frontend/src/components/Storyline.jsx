import React, { useEffect } from 'react';
import './Storyline.css';

const Storyline = () => {
  
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.story-step');
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight * 0.8) {
          el.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="storyline-section container">
      <div className="section-header text-center">
        <h2>How It Works</h2>
        <p>The journey of a meal from surplus to someone in need.</p>
      </div>

      <div className="story-timeline">
        <div className="story-line"></div>
        
        <div className="story-step left">
          <div className="story-icon">🍲</div>
          <div className="story-content">
            <h3>1. The Surplus</h3>
            <p>Restaurants, weddings, or individuals find themselves with high-quality extra food.</p>
          </div>
        </div>

        <div className="story-step right">
          <div className="story-icon">📱</div>
          <div className="story-content">
            <h3>2. The Connection</h3>
            <p>Donors quickly post details on the platform. The system matches location data immediately.</p>
          </div>
        </div>

        <div className="story-step left">
          <div className="story-icon">🚲</div>
          <div className="story-content">
            <h3>3. The Pickup</h3>
            <p>Local NGOs and verified volunteers claim the food and dispatch a pickup rider.</p>
          </div>
        </div>

        <div className="story-step right">
          <div className="story-icon">❤️</div>
          <div className="story-content">
            <h3>4. The Impact</h3>
            <p>Nutritious food reaches vulnerable communities, preventing hunger and eliminating waste.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Storyline;
