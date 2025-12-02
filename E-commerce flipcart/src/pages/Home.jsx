import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Banner from '../components/Banner';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [topDeals, setTopDeals] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:8000/api/products/');
                const allProducts = response.data;

                // Set all products
                setProducts(allProducts);

                // Extract categories
                const cats = ['all', ...new Set(allProducts.map(p => p.category))];
                setCategories(cats);

                // Set featured products (first 15 products)
                setFeaturedProducts(allProducts.slice(0, 15));

                // Set top deals (15 products with rating > 4)
                const deals = allProducts.filter(p => p.rating?.rate > 4).slice(0, 15);
                setTopDeals(deals);

            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
                <p>Loading products...</p>
            </div>
        );
    }

    return (
        <div className="home-page">
            <Banner />

            <div className="categories-bar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                ))}
            </div>

            <div className="container">
                {!searchQuery && (
                    <>
                        {/* Featured Products Section */}
                        <div className="featured-section">
                            <div className="section-header">
                                <h2>Featured Products</h2>
                                <p>Handpicked items just for you</p>
                            </div>
                            <div className="featured-grid">
                                {featuredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>

                        {/* Top Deals Section */}
                        <div className="deals-section">
                            <div className="section-header">
                                <h2>Top Deals</h2>
                                <p>Best rated products at amazing prices</p>
                            </div>
                            <div className="deals-grid">
                                {topDeals.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {/* All Products Section */}
                <div className="all-products-section">
                    <div className="section-header">
                        <h2>{searchQuery ? 'Search Results' : 'All Products'}</h2>
                        {!searchQuery && <p>Explore our complete collection</p>}
                        {searchQuery && <p>{filteredProducts.length} items found for "{searchQuery}"</p>}
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/error-no-search-results_2353c5.png" alt="No Results" width="300" />
                            <h3>Sorry, no results found!</h3>
                            <p>Please check the spelling or try searching for something else</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
