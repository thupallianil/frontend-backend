import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const banners = [
        {
            id: 1,
            title: 'Big Savings on Electronics',
            subtitle: 'Up to 70% OFF on Laptops, Phones & More',
            bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80'
        },
        {
            id: 2,
            title: 'Fashion Sale',
            subtitle: 'Trending Styles at Unbeatable Prices',
            bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'
        },
        {
            id: 3,
            title: 'Home & Kitchen',
            subtitle: 'Transform Your Space - Starting ₹199',
            bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'
        },
        {
            id: 4,
            title: 'Sports & Fitness',
            subtitle: 'Get Fit, Stay Healthy - Up to 60% OFF',
            bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80'
        },
        {
            id: 5,
            title: 'Books & More',
            subtitle: 'Bestsellers & New Arrivals - Extra 20% OFF',
            bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 4000);

        return () => clearInterval(timer);
    }, [banners.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <div className="banner-container">
            <div className="banner-slider">
                {banners.map((banner, index) => (
                    <div
                        key={banner.id}
                        className={`banner-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ background: banner.bgColor }}
                    >
                        <div className="banner-content">
                            <div className="banner-text">
                                <h2>{banner.title}</h2>
                                <p>{banner.subtitle}</p>
                                <button className="banner-btn">Shop Now</button>
                            </div>
                            <div className="banner-image">
                                <img src={banner.image} alt={banner.title} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="banner-nav prev" onClick={prevSlide}>
                <ChevronLeft size={24} />
            </button>
            <button className="banner-nav next" onClick={nextSlide}>
                <ChevronRight size={24} />
            </button>

            <div className="banner-dots">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Banner;
