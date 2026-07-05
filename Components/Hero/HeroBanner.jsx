import React from 'react'
import './HeroBanner.css'

const HeroBanner = () => {
    return (
        <div className='hero-container'>
        <div className="herobanner">
            <div className="banner-text text-left left-[16%]">
                <h1 className='text-[70px] font-bold text-[#1A1A1A] leading-20'>Welcome to Our <br />Store</h1>
                <p className='text-[18px] text-[#1A1A1A]'>Discover the best products at unbeatable prices.</p>
                <button className="shop-now-button">Shop Now</button>
            </div>
        </div>
        </div>
    );
};


export default HeroBanner
