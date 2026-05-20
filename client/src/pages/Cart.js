import React from 'react';
import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart, updateQuantity }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <h2>Your Cart is Empty</h2>
          <p>Start shopping to add items to your cart!</p>
          <Link to="/" style={{ color: '#667eea', textDecoration: 'none', fontWeight: 'bold' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item._id} className="cart-item">
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="product-price">${item.price.toFixed(2)}</div>
              <div className="cart-item-quantity">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div style={{ textAlign: 'right', minWidth: '150px' }}>
              <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>$10.00</span>
        </div>
        <div className="summary-row">
          <span>Tax:</span>
          <span>${(total * 0.1).toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${(total + 10 + total * 0.1).toFixed(2)}</span>
        </div>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <Link to="/">
          <button className="add-to-cart-btn" style={{ width: 'auto', padding: '10px 20px' }}>
            Continue Shopping
          </button>
        </Link>
        <Link to="/checkout">
          <button className="checkout-btn" style={{ width: 'auto', padding: '10px 30px' }}>
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}
