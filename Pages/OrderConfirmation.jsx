import React from "react";
import { Link } from "react-router-dom";


const OrderConfirmation = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-blue-400">

            <div className="w-[420px] p-8 rounded-2xl backdrop-blur-lg bg-white/20 shadow-xl text-white">

                {/* Success Icon */}
                <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-white text-indigo-600 text-2xl font-bold mb-4">
                    ✓
                </div>

                {/* Title */}
                <h1 className="text-2xl font-semibold text-center">Order Placed</h1>
                <p className="text-sm text-center opacity-80 mt-1">
                    We’ve received your order and it’s already being processed.
                </p>

                {/* Divider */}
                <div className="h-px bg-white/30 my-5"></div>

                {/* Order Info */}
                <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                        <span>Order ID</span>
                        <span className="font-medium">#A72K93</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Payment</span>
                        <span className="font-medium">Cash on Delivery</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Total</span>
                        <span className="font-medium">$40.00</span>
                    </div>
                </div>

                {/* Timeline */}
                <div className="mt-6 space-y-1 text-sm">
                    <div className="font-semibold">✔ Order Confirmed</div>
                    <div className="opacity-60">Shipped</div>
                    <div className="opacity-60">Out for Delivery</div>
                </div>

                {/* Buttons */}
                <div className="mt-6 space-y-3">
                    <button className="w-full py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition">
                        Track Order
                    </button>

                    <Link to="/">
                        <button className="w-full py-3 border border-white rounded-lg hover:bg-white/10 transition">
                            Back to Shop
                        </button>
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default OrderConfirmation;