import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './OrderSummary.css';

const OrderSummary = () => {
  const { state: order } = useLocation();
  const navigate = useNavigate();

  if (!order) {
    return (
      <div className="order-summary-page">
        <h2>No Order Found</h2>
        <p>Redirecting you back...</p>
        <button onClick={() => navigate('/')}>Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="order-summary-page">
      <h2>Order Summary</h2>
      <p><strong>Product:</strong> {order.product}</p>
      <p><strong>Size:</strong> {order.size}</p>

      <p><strong>Shipping Address:</strong></p>
      <p>
        {order.address.fullName}, {order.address.house}, {order.address.area},<br />
        {order.address.city}, {order.address.state} - {order.address.pincode}<br />
        Mobile: {order.address.mobile}
      </p>

      <p><strong>Payment:</strong> {order.payment}</p>
      {order.upiId && <p><strong>UPI ID:</strong> {order.upiId}</p>}
      {order.cardNumber && (
        <p><strong>Card Ending:</strong> ****{order.cardNumber.slice(-4)}</p>
      )}
      <p><strong>Order Date:</strong> {order.date}</p>
      <button onClick={() => navigate('/')}>Back to Shop</button>
    </div>
  );
};

export default OrderSummary;
