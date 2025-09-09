

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../../assets/logo1.png';
import instagram_icon from '../../assets/instagram.png';
import facebook_icon from '../../assets/facebook.png';
import whatsapp_icon from '../../assets/whatsapp.png';

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={logo} alt="Logo" height="50px" />
        <p></p>
      </div>

      <ul className='footer-links'>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/offices">Offices</Link></li>
        <li><Link to="/company">Company</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

     <div className='footer-social-icon'>
  <div className="footer-icon-container">
    <a href="https://www.instagram.com/prince_sarat18" target="_blank" rel="noopener noreferrer">
      <img src={instagram_icon} alt="Instagram" height="30px" />
    </a>
  </div>
  <div className="footer-icon-container">
    <a href="https://www.facebook.com/sarat.swain.161214" target="_blank" rel="noopener noreferrer">
      <img src={facebook_icon} alt="Facebook" height="30px" />
    </a>
  </div>
  <div className="footer-icon-container">
    <a href="https://wa.me/7873954675" target="_blank" rel="noopener noreferrer">
      <img src={whatsapp_icon} alt="WhatsApp" height="30px" />
    </a>
  </div>
</div>


      <div className="footer-copyright">
        <hr />
        <p>© 2025 GlowMart - All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;

