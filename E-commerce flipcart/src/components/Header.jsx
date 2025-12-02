import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="Flipkart" className="logo-img" />
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <button type="submit" className="search-icon-btn">
            <Search size={20} color="#717478" />
          </button>
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <div className="nav-actions">
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              <User size={20} />
              <span>Login</span>
            </Link>
          )}

          <Link to="/cart" className="cart-link">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={24} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span>Cart</span>
          </Link>

          <Link to="/seller" className="more-options">
            <span>Become a Seller</span>
          </Link>

          <div className="more-options dropdown-container">
            <span>More</span>
            <ChevronDown size={16} />
            <div className="dropdown-menu">
              <div className="dropdown-item">Notification Preferences</div>
              <div className="dropdown-item">24x7 Customer Care</div>
              <div className="dropdown-item">Advertise</div>
              <div className="dropdown-item">Download App</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
