import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ cart }) {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <div className="header-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <div className="logo">🛍️ EcoMart</div>
        </Link>
        <Link to="/cart" style={{ textDecoration: 'none', color: 'white' }}>
          <div className="cart-icon">
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
        </Link>
      </div>
    </header>
  );
}
