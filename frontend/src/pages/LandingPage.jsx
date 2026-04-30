import React from 'react';
import Hero from '../components/Hero';
import Flashcards from '../components/Flashcards';
import Storyline from '../components/Storyline';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Hero />
      <Storyline />
      <Flashcards />
    </div>
  );
};

export default LandingPage;
