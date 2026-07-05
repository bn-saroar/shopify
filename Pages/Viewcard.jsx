import React from 'react'
import '../Components/CSS/Viewcard.css'

const Viewcard = () => {
    return (
        <div className="viewcard">
            <div className="viewcard-container">

                <div className="viewcard-left">
                    <div className="viewcard-thumbnails">
                        <img src="/images/product.png" alt="" />
                        <img src="/images/product.png" alt="" />
                        <img src="/images/product.png" alt="" />
                    </div>

                    <div className="viewcard-main-image">
                        <img src="/images/product.png" alt="" />
                    </div>
                </div>

                <div className="viewcard-right">
                    <h1>ONE LIFE GRAPHIC T-SHIRT</h1>

                    <div className="viewcard-rating">★★★★★ 4.5/5</div>

                    <div className="viewcard-price">
                        $260 <span className="viewcard-old-price">$300</span>
                        <span className="viewcard-discount">-40%</span>
                    </div>

                    <div className="viewcard-desc">
                        This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric.
                    </div>

                    <div>
                        <strong>Select Colors</strong>
                        <div className="viewcard-colors">
                            <div className="color active" style={{ background: "#6b6b3c" }}></div>
                            <div className="color" style={{ background: "#1f3d3b" }}></div>
                            <div className="color" style={{ background: "#2c2c54" }}></div>
                        </div>
                    </div>

                    <div>
                        <strong>Choose Size</strong>
                        <div className="viewcard-sizes">
                            <div className="size">Small</div>
                            <div className="size">Medium</div>
                            <div className="size active">Large</div>
                            <div className="size">X-Large</div>
                        </div>
                    </div>

                    <div className="viewcard-cart">
                        <div className="viewcard-qty">
                            <button>-</button>
                            <span>1</span>
                            <button>+</button>
                        </div>
                        <button className="viewcard-btn">Add to Cart</button>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Viewcard