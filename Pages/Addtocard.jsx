import React from 'react'
import '../Components/CSS/Addtocard.css'
import { Link } from 'react-router-dom'

const Addtocard = () => {
  return (
    <div className='addcard-container flex flex-col lg:flex-row items-start justify-between gap-10 px-6 lg:px-20 py-10 bg-gray-50'>

      {/* Left: Product Section */}
      <div className="card-item flex gap-6 bg-white p-6 rounded-2xl shadow-sm w-full lg:w-2/3">

        <div className='card-leftimg w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden border'>
          <img
            src="https://via.placeholder.com/150"
            alt="Product"
            className="w-full h-full object-cover"
          />
        </div>

        <div className='card-details flex flex-col justify-between'>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Product Title
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Size: M
            </p>

            
          </div>
          <p className="text-md font-medium text-gray-900 mt-3">
              Price: $XX.XX
            </p>
        </div>

      </div>

      {/* Right: Order Summary */}
      <div className="all-carditem-list w-full lg:w-1/3">
        <div className="card-item bg-white p-6 rounded-2xl shadow-sm">

          <h1 className="text-xl font-semibold text-gray-800 mb-6">
            Order Summary
          </h1>

          <div className="order-details space-y-3 text-sm text-gray-600">
            <h5 className="flex justify-between">
              Subtotal <span className="text-gray-800 font-medium">699</span>
            </h5>

            <h5 className="flex justify-between text-green-600">
              Discount 20% <span>-489</span>
            </h5>

            <p className="flex justify-between">
              Delivery fee <span>$XX.XX</span>
            </p>

            <hr />

            <p className="flex justify-between text-base font-semibold text-gray-900">
              Total Amount <span>$XX.XX</span>
            </p>
          </div>

          {/* Coupon */}
          <div className="card-button mt-6 space-y-4">

            <div className="card-cupon flex border rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder='Enter coupon code'
                className="flex-1 px-3 py-2 outline-none text-sm"
              />
              <button className="bg-black text-white px-4 text-sm hover:bg-gray-800 transition">
                Apply
              </button>
            </div>

            {/* Checkout */}
            <div className="checkout-btn">
              <Link to="/checkout">
                <button className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition">
                  Checkout
                </button>
              </Link>
            </div>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Addtocard