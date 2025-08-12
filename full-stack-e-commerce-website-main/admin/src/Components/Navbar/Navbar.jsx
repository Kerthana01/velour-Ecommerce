import React from 'react';
import './Navbar.css';
import navlogo from '../../assets/bag_logo.webp';
import navprofile from '../../assets/nav-profile.svg';

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={navlogo} alt="" className="navlogo" />
        <p className="nav-title">VELOURA</p>
      </div>
      <img src={navprofile} className='nav-profile' alt="" />
    </div>
  );
}

export default Navbar;
