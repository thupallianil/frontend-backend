import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

    if (cart.length === 0) {
        return (
            <div className="empty-cart container">
                <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Cart" className="empty-cart-img" />
                <h2>Your cart is empty!</h2>
                <p>Add items to it now.</p>
                <Link to="/" className="btn-primary">Shop Now</Link>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <div className="cart-layout">
                <div className="cart-items-section">
                    <div className="cart-header">
                        <h3>My Cart ({cartCount})</h3>
                    </div>

                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-image">
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className="cart-item-details">
                                <Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link>
                                <div className="cart-item-meta">
                                    <span className="seller-info">Seller: RetailNet</span>
                                    <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="Assured" className="assured-badge" />
                                </div>
                                <div className="cart-price-row">
                                    <span className="current-price">${item.price}</span>
                                    <span className="original-price">${(item.price * 1.2).toFixed(2)}</span>
                                    <span className="discount">20% Off</span>
                                </div>
                                <div className="cart-actions">
                                    <div className="quantity-control">
                                        <button
                                            disabled={item.quantity <= 1}
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >-</button>
                                        <input type="text" value={item.quantity} readOnly />
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <button className="action-link" onClick={() => removeFromCart(item.id)}>REMOVE</button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="place-order-bar">
                        <button className="btn-place-order">PLACE ORDER</button>
                    </div>
                </div>

                <div className="price-details-section">
                    <div className="price-details-card">
                        <h3>PRICE DETAILS</h3>
                        <div className="price-row">
                            <span>Price ({cartCount} items)</span>
                            <span>${(cartTotal * 1.2).toFixed(2)}</span>
                        </div>
                        <div className="price-row">
                            <span>Discount</span>
                            <span className="success-text">-${(cartTotal * 0.2).toFixed(2)}</span>
                        </div>
                        <div className="price-row">
                            <span>Delivery Charges</span>
                            <span className="success-text">Free</span>
                        </div>
                        <div className="total-row">
                            <span>Total Amount</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="savings-message">
                            You will save ${(cartTotal * 0.2).toFixed(2)} on this order
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
