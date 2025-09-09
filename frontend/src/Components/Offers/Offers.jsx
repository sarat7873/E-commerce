import React from "react";
import "./Offers.css";
import exclu from "../../assets/exclu.webp";
import { useNavigate } from "react-router-dom";

const Offers = () => {
  const navigate = useNavigate();

  const handleCheckNow = () => {
    navigate("/offers"); // Go to the offers page
  };

  return (
    <div className='offers'>
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>ONLY ON BEST SELLERS PRODUCTS</p>
        <button onClick={handleCheckNow}>Check Now</button>
      </div>
      <div className="offers-right">
        <img src={exclu} alt="Exclusive Offers Banner" />
      </div>
    </div>
  );
};

export default Offers;
