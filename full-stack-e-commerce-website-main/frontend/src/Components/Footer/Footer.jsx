import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

// Updated logo
import footer_logo from '../Assets/bag_logo.webp';
import instagram_icon from '../Assets/instagram_icon.png';
import pinterest_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';

const Footer = () => {
  return (
    <div className='footer'>
      {/* Logo Section - Clickable */}
      <div className="footer-logo">
        <Link to="/">
          <img src={footer_logo} alt='VELOURA Logo' />
        </Link>
        <p>VELOURA</p>
      </div>

      {/* Links */}
      <ul className='footer-links'>
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* Social Icons */}
      <div className="footer-social-icon">
        <div className="footer-icons-container">
          <img src={instagram_icon} alt='Instagram' />
        </div>
        <div className="footer-icons-container">
          <img src={pinterest_icon} alt='Pinterest' />
        </div>
        <div className="footer-icons-container">
          <img src={whatsapp_icon} alt='WhatsApp' />
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <hr />
        <p>Copyright © 2024 - All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
