
import React, { useContext, useState } from 'react';
import './CartItems.css';
import remove_icon from '../../assets/remove.webp';
import { ShopContext } from '../../Context/ShopContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState('');

  const handlePromoSubmit = () => {
    if (promoCode.trim() === '') {
      toast.error('Please enter a promo code');
    } else {

      toast.success(`Promo code "${promoCode}" applied!`);
    }
  };

  const handleCheckout = () => {
    if (getTotalCartAmount() === 0) {
      toast.warn('Your cart is empty');
    } else {
     
      toast.success('Proceeding to checkout...');
    }
  };

  return (
    <div className='cartItems'>
      <div className='cartitems-format-main'>
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product.map((product) => {
        if (cartItems[product.id] > 0) {
          return (
            <div key={product.id}>
              <div className='cartItems-format cartitems-format-main'>
                <img src={product.image} alt={product.name} height='100px' />
                <p>{product.name}</p>
                <p>₹{product.new_price}</p>
                <button className='cartitems-quantity'>
                  {cartItems[product.id]}
                </button>
                <p>₹{product.new_price * cartItems[product.id]}</p>
                <img
                  src={remove_icon}
                  alt='Remove'
                  height='20px'
                  onClick={() => removeFromCart(product.id)}
                  style={{ cursor: 'pointer' }}
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      <div className='cartitems-down'>
        <div className='cartitems-total'>
          <h1>Cart Totals</h1>
          <div>
            <div className='cartitems-total-item'>
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className='cartitems-total-item'>
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className='cartitems-total-item'>
              <p>Total</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
          </div>
          <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
        </div>

        <div className='cartitems-promocode'>
          <p>If you have a promo code, enter it here</p>
          <div className='cartitems-promobox'>
            <input
              type='text'
              placeholder='Promo code'
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <button onClick={handlePromoSubmit}>Submit</button>
          </div>
        </div>
      </div>

      {}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default CartItems;
