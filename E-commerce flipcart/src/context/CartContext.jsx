import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const { user, token } = useAuth();
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // If logged in, fetch cart from server
    useEffect(() => {
        const fetchCart = async () => {
            if (token) {
                try {
                    const resp = await axios.get('http://localhost:8000/api/cart-items/');
                    // resp.data is list of cart items with product_data
                    const items = resp.data.map(ci => ({
                        id: ci.id,
                        quantity: ci.quantity,
                        product: ci.product_data,
                    }));
                    setCart(items);
                } catch (err) {
                    console.error('Failed to fetch cart', err.response || err.message);
                }
            }
        };
        fetchCart();
    }, [token]);

    useEffect(() => {
        // persist local cart only for anonymous users
        if (!token) {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }, [cart, token]);

    const addToCart = async (product) => {
        if (token) {
            try {
                await axios.post('http://localhost:8000/api/cart-items/', { product: product.id, quantity: 1 });
                // re-fetch cart
                const resp = await axios.get('http://localhost:8000/api/cart-items/');
                const items = resp.data.map(ci => ({ id: ci.id, quantity: ci.quantity, product: ci.product_data }));
                setCart(items);
                return;
            } catch (err) {
                console.error('Add to cart failed', err.response || err.message);
            }
        }
        // fallback to local cart
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.product.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { product, quantity: 1 }];
        });
    };

    const removeFromCart = async (productIdOrCartItemId) => {
        if (token) {
            try {
                // if numeric id provided assume cart-item id
                await axios.delete(`http://localhost:8000/api/cart-items/${productIdOrCartItemId}/`);
                const resp = await axios.get('http://localhost:8000/api/cart-items/');
                const items = resp.data.map(ci => ({ id: ci.id, quantity: ci.quantity, product: ci.product_data }));
                setCart(items);
                return;
            } catch (err) {
                console.error('Remove cart item failed', err.response || err.message);
            }
        }
        setCart((prevCart) => prevCart.filter((item) => item.product.id !== productIdOrCartItemId));
    };

    const updateQuantity = async (cartItemIdOrProductId, quantity) => {
        if (quantity < 1) return;
        if (token) {
            try {
                await axios.patch(`http://localhost:8000/api/cart-items/${cartItemIdOrProductId}/`, { quantity });
                const resp = await axios.get('http://localhost:8000/api/cart-items/');
                const items = resp.data.map(ci => ({ id: ci.id, quantity: ci.quantity, product: ci.product_data }));
                setCart(items);
                return;
            } catch (err) {
                console.error('Update cart item failed', err.response || err.message);
            }
        }
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.product.id === cartItemIdOrProductId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = async () => {
        if (token) {
            try {
                const resp = await axios.get('http://localhost:8000/api/cart-items/');
                const items = resp.data;
                for (const ci of items) {
                    await axios.delete(`http://localhost:8000/api/cart-items/${ci.id}/`);
                }
                setCart([]);
                return;
            } catch (err) {
                console.error('Clear cart failed', err.response || err.message);
            }
        }
        setCart([]);
    };

    const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 0), 0);
    const cartTotal = cart.reduce((acc, item) => acc + ((item.product?.price || item.price || 0) * item.quantity), 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
