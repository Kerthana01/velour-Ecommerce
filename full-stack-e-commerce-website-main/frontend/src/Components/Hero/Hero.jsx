import React, { useRef } from 'react';
import './Hero.css';
import arrow_icon from '../Assets/arrow.png';
import hero_image from '../Assets/lisa.png.png';

const Hero = () => {
  const heroImageRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    heroImageRef.current.style.transform = `rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    heroImageRef.current.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
  };

  return (
    <div className="hero" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-left">
        <h2>New Arrivals Only</h2>
        <div className="hero-hand-icon">
        </div>
        <p>Best Fashion Deals</p>
        <button className="hero-latest-btn">
          Shop Now
          <img src={arrow_icon} alt="arrow" className="arrow-icon" />
        </button>
      </div>
      <div className="hero-right">
        <img ref={heroImageRef} src={hero_image} alt="hero" />
      </div>
    </div>
  );
};

export default Hero;
