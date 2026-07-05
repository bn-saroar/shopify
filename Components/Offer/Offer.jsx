import React from 'react'
import './Offer.css'

const Offer = () => {
    return (
        <div className="bg-gray-100 text-center py-12 mt-16 flex justify-center gap-20 items-center">
            <div className="mans_offer">
                <h2 className='text-4xl font-bold text-white'>Special Offer</h2>
                <p className='text-white'>Get 20% off on your first purchase!</p>
            </div>
            <div className="womens_offer">
                <h2 className='text-4xl font-bold text-white'>Exclusive Women's Offer</h2>
                <p className='text-white'>Buy one get one 50% off on all women's clothing!</p>
            </div>

        </div>
    )
}

export default Offer
