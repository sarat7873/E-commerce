import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BuyNowFlow.css';

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const BuyNowFlow = ({ product, selectedSize, onClose }) => {
  const [address, setAddress] = useState({
    fullName: '',
    mobile: '',
    house: '',
    area: '',
    pincode: '',
    city: '',
    state: ''
  });

  const [payment, setPayment] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [confirmation, setConfirmation] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const { fullName, mobile, house, area, pincode, city, state } = address;
    if (!fullName || !mobile || !house || !area || !pincode || !city || !state || !payment ||
      (payment === 'upi' && !upiId) ||
      (payment === 'card' && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv))) {
      setConfirmation("⚠️ Please fill all required details.");
      return;
    }

    const order = {
      product: product.name,
      size: selectedSize,
      address,
      payment,
      upiId: payment === 'upi' ? upiId : '',
      cardNumber: payment === 'card' ? cardDetails.number : '',
      date: new Date().toLocaleString()
    };

    navigate('/order-summary', { state: order });
  };

  return (
    <div className="buynow-overlay">
      <div className="buynow-box">
        <h2>Checkout - Buy Now</h2>
        <form onSubmit={handleSubmit}>
          <label>Shipping Address:</label>
          <input placeholder="Full Name" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
          <input placeholder="Mobile Number" value={address.mobile} onChange={(e) => setAddress({ ...address, mobile: e.target.value })} />
          <input placeholder="House No., Building Name" value={address.house} onChange={(e) => setAddress({ ...address, house: e.target.value })} />
          <input placeholder="Road Name, Area, Colony" value={address.area} onChange={(e) => setAddress({ ...address, area: e.target.value })} />
          <input placeholder="Pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
          <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />

          <label>State:</label>
          <select value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })}>
            <option value="">Select State</option>
            {indianStates.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>

          <label>Payment Method:</label>
          <select value={payment} onChange={(e) => setPayment(e.target.value)}>
            <option value="">Select Payment</option>
            <option value="cod">Cash on Delivery</option>
            <option value="upi">UPI</option>
            <option value="card">Credit/Debit Card</option>
          </select>

          {payment === 'upi' && (
            <>
              <label>UPI ID:</label>
              <input
                type="text"
                placeholder="example@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            </>
          )}

          {payment === 'card' && (
            <>
              <label>Card Number:</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
              />

              <label>Expiry Date:</label>
              <input
                type="text"
                placeholder="MM/YY"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
              />

              <label>CVV:</label>
              <input
                type="password"
                placeholder="123"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              />
            </>
          )}

          <button type="submit" className="confirm">Confirm Order</button>
          <button type="button" onClick={onClose} className="cancel">Cancel</button>
        </form>

        {confirmation && <p className="confirmation">{confirmation}</p>}
      </div>
    </div>
  );
};

export default BuyNowFlow;
