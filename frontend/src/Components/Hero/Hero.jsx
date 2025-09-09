import React from 'react';
import './Hero.css';
import herobanner from '../../assets/herobanner.png';

const Hero = () => {
  return (
    <div className="hero">
      <img src={herobanner} alt="Hero banner" className="hero-image" />
    </div>
  );
};

export default Hero;
