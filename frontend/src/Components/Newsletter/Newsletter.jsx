

import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setMessage('Please enter an email address.');
    } else if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address.');
    } else {
      setMessage('🎉 Subscribed successfully!');
      setEmail('');
    }
  };

  return (
    <div className="newsletter-container">
      <h1>🎁 Get Exclusive Offers</h1>
      <p>Subscribe to our newsletter and never miss an update!</p>
      <div className="newsletter-input">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage('');
          }}
        />
        <button onClick={handleSubscribe}>Subscribe</button>
      </div>
      {message && <p className="newsletter-message">{message}</p>}
    </div>
  );
};

export default Newsletter;
