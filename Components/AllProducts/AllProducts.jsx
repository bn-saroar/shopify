import React from 'react'
import './AllProducts.css'
import data_products from '../../assets/newproducts'
import { Link } from 'react-router-dom'

const AllProducts = ({ limit }) => {
    return (
        <div>
            <div className="product_heading text-center mt-10">
                <h1 className='text-5xl font-bold'>All Products</h1>
                <p className='text-lg mt-2'>Explore our wide range of products below:</p>
            </div>

            <div className="products_container grid grid-cols-4 gap-6 mt-10">

                {data_products.slice(0, limit).map((item) => (
                    <div
                        key={item.id}
                        className="bg-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
                    >

                        {/* Image */}
                        <div className="w-full h-90 overflow-hidden">
                           <Link to="Viewcard"><img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover object-top hover:scale-110 transition duration-300"
                            /></Link>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                            <h2 className="text-lg font-semibold text-gray-800 truncate text-center">
                                {item.name}
                            </h2>

                            <div className='flex items-center justify-center gap-10 mt-3'>
                                <p className="text-sm text-gray-500 mt-1">
                                    Category: <span className="font-medium">{item.category}</span>
                                </p>

                                <div className="flex items-center gap-3 mt-1">
                                    <p className="text-lg font-bold text-green-600">
                                        ${item.new_price}
                                    </p>
                                    <p className="text-sm text-gray-400 line-through">
                                        ${item.old_price}
                                    </p>
                                </div>
                            </div>

                            {/* <button className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
                                View Product
                            </button> */}
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default AllProducts