import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="wishlist-icon">
                <Heart size={16} color="#c2c2c2" />
            </div>
            <Link to={`/product/${product.id}`} className="product-link">
                <div className="product-image-container">
                    <img src={product.image} alt={product.title} className="product-image" />
                </div>
                <div className="product-info">
                    <h3 className="product-title">{product.title}</h3>
                    <div className="product-rating-container">
                        <span className="product-rating">
                            {product.rating?.rate || 4.5} ★
                        </span>
                        <span className="product-reviews">({product.rating?.count || 100})</span>
                    </div>
                    <div className="product-price-container">
                        <span className="current-price">${product.price}</span>
                        <span className="original-price">${(product.price * 1.2).toFixed(2)}</span>
                        <span className="discount">20% off</span>
                    </div>
                    {product.price > 50 && <div className="free-delivery">Free delivery</div>}
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
