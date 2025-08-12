import React, { useRef } from 'react';
import './Offers.css';
import exclusive_image from '../Assets/exclusive_image.png';

export const Offers = () => {
  const imageRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    imageRef.current.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    imageRef.current.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
  };

  return (
    <div
      className='offers'
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>ONLY ON BEST SELLERS PRODUCTS</p>
        <button>Check Now</button>
      </div>

      <div className="offers-right">
        <img ref={imageRef} src={exclusive_image} alt='Exclusive Offer' />
      </div>
    </div>
  );
};
