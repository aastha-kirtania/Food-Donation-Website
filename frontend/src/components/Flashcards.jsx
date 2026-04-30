import React from 'react';
import './Flashcards.css';

const Flashcards = () => {
  const cards = [
    {
      id: 1,
      title: 'Combating Child Malnutrition',
      desc: 'Nourishing the future by redirecting high-quality surplus food to rural schools and orphanages.',
      img: '/images/children.png',
      stats: '50k+ Meals Served'
    },
    {
      id: 2,
      title: 'Urban Slum Relief Drives',
      desc: 'Organizing weekly drives utilizing excess food from large city events to feed thousands.',
      img: '/images/slum.png',
      stats: '120 Active Volunteers'
    },
    {
      id: 3,
      title: 'Disaster Relief Camps',
      desc: 'Quick mobilization of resources linking community kitchens to crisis centers.',
      img: '/images/relief.png',
      stats: 'Response under 24hrs'
    }
  ];

  return (
    <section className="flashcards-section container">
      <div className="section-header text-center animate-fade-in">
        <h2>The Work We Did</h2>
        <p>Real stories of impact, powered by your surplus food donations.</p>
      </div>

      <div className="flashcards-container">
        {cards.map((card, idx) => (
          <div key={card.id} className={`flip-card animate-fade-in delay-${(idx+1)*100}`}>
            <div className="flip-card-inner">
              <div className="flip-card-front" style={{ backgroundImage: `url(${card.img})` }}>
                <div className="card-front-overlay">
                  <h3>{card.title}</h3>
                </div>
              </div>
              <div className="flip-card-back">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <div className="card-stats">
                  <span>✨ {card.stats}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Flashcards;
