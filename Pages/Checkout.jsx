import React from 'react';
import '../Components/CSS/Checkout.css';
import { Link } from 'react-router-dom';

const Checkout = () => {
    return (
        <div className='checkout'>
            {/* Header / Steps */}
            <div className="Checkout-wrapper">
                <span>Cart</span>
                <span>Review</span>
                <strong>Checkout</strong>
            </div>

            <div className="Checkout-container">
                {/* Left Side */}
                <div className="Checkout-left">
                    <h2>Checkout</h2>

                    <p><strong>Shipping Information</strong></p>

                    <div className="row Checkout-options">
                        <label className="box active" htmlFor="delivery">
                            <input className='mx-2' type="radio" id="delivery" name="shipping" defaultChecked />
                            Delivery
                        </label>
                        <label className="box active" htmlFor="pickup">
                            <input className='mx-2' type="radio" id="pickup" name="shipping" />
                            Pick up
                        </label>
                        {/* <div className="box active">Delivery</div>
                        <div className="box">Pick up</div> */}
                    </div>

                    <input className="input" placeholder="Full name" />
                    <input className="input" placeholder="Email address" />
                    <input className="input" placeholder="Phone number" />
                    <input className="input" placeholder="Country" />

                    <div className="row Checkout-options">
                        <input className="input" placeholder="City" />
                        <input className="input" placeholder="State" />
                        <input className="input" placeholder="ZIP" />
                    </div>

                    <p className="Checkout-small">
                        <input type="checkbox" /> I agree to terms and conditions
                    </p>

                    {/* ✅ Payment Section Added */}
                    <div className="payment-section">
                        <h3>Payment Method</h3>

                        <label className="payment-option">
                            <input type="radio" name="payment" defaultChecked />
                            Cash on Delivery
                        </label>

                        <label className="payment-option">
                            <input type="radio" name="payment" />
                            Credit / Debit Card
                        </label>

                        <label className="payment-option">
                            <input type="radio" name="payment" />
                            UPI / Online Payment
                        </label>
                    </div>
                </div>

                {/* Right Side */}
                <div className="Checkout-right">
                    <h3>Review your cart</h3>

                    <div className="Checkout-product">
                        <img src="https://via.placeholder.com/60" alt="product" />
                        <div>
                            <div>Sofa Premium</div>
                            <div>$20.00</div>
                        </div>
                    </div>

                    <div className="Checkout-product">
                        <img src="https://via.placeholder.com/60" alt="product" />
                        <div>
                            <div>Iron Desk</div>
                            <div>$25.00</div>
                        </div>
                    </div>

                    <div className="Checkout-summary">
                        <div><span>Subtotal</span><span>$45.00</span></div>
                        <div><span>Shipping</span><span>$5.00</span></div>
                        <div><span>Discount</span><span>-$10.00</span></div>
                        <div className="total"><span>Total</span><span>$40.00</span></div>
                    </div>
                    <Link to="/OrderConfirmation">
                        <button className="Checkout-btn">Pay Now</button>
                    </Link>

                    <div className="Checkout-small">
                        Secure Checkout - SSL Encrypted
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;