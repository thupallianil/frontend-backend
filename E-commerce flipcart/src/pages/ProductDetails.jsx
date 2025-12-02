import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Zap, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`http://localhost:8000/api/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Error fetching product details:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product);
        // Optional: Show a toast or feedback
    };

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/cart');
    };

    if (loading) return <div className="loading-container"><div className="loader"></div></div>;
    if (!product) return <div className="error-container">Product not found</div>;

    return (
        <div className="product-details-page container">
            <div className="product-details-layout">
                <div className="left-column">
                    <div className="image-wrapper">
                        <img src={product.image} alt={product.title} />
                    </div>
                    <div className="action-buttons">
                        <button className="btn-cart" onClick={handleAddToCart}>
                            <ShoppingCart size={20} />
                            ADD TO CART
                        </button>
                        <button className="btn-buy" onClick={handleBuyNow}>
                            <Zap size={20} />
                            BUY NOW
                        </button>
                    </div>
                </div>

                <div className="right-column">
                    <div className="breadcrumb">
                        Home &gt; {product.category} &gt; {product.title}
                    </div>

                    <h1 className="details-title">{product.title}</h1>

                    <div className="rating-badge">
                        {product.rating?.rate} <Star size={12} fill="white" />
                    </div>
                    <span className="rating-count">{product.rating?.count} Ratings & Reviews</span>

                    <div className="price-section">
                        <span className="details-price">${product.price}</span>
                        <span className="details-original-price">${(product.price * 1.2).toFixed(2)}</span>
                        <span className="details-discount">20% off</span>
                    </div>

                    <div className="offers-section">
                        <h3>Available offers</h3>
                        <ul>
                            <li><span className="tag">Bank Offer</span> 5% Unlimited Cashback on Flipkart Axis Bank Credit Card</li>
                            <li><span className="tag">Bank Offer</span> 10% off on SBI Credit Card, up to $15</li>
                            <li><span className="tag">Special Price</span> Get extra 20% off (price inclusive of discount)</li>
                        </ul>
                    </div>

                    <div className="description-section">
                        <h3>Product Description</h3>
                        <p>{product.description}</p>
                    </div>

                    <div className="specifications">
                        <h3>Specifications</h3>
                        <div className="spec-row">
                            <span className="spec-label">Category</span>
                            <span className="spec-value">{product.category}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
