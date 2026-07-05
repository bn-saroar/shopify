import React from 'react'
import HeroBanner from '../Components/Hero/HeroBanner'
import AllProducts from '../Components/AllProducts/AllProducts'
import Offer from '../Components/Offer/Offer'
import NewProducts from '../Components/NewProducts/NewProducts'

const Shop = () => {

  // এখানে তুমি control করবে
  const homeProducts = 8
  const newProducts = 4
  const offerProducts = 3

  return (
    <div>

      <HeroBanner />

      {/* New Products Section */}
      <NewProducts limit={newProducts} />

      {/* Offer Section */}
      <Offer limit={offerProducts} />

      {/* All Products Section */}
      <AllProducts limit={homeProducts} />

    </div>
  )
}

export default Shop