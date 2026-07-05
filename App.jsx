import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Shop from './Pages/Shop'
import Product from './Pages/Product'
import Footer from '../src/Components/Footer/Footer'
import Cart from './Pages/cart'
import ShopCategory from './Pages/ShopCategory'
import LoginSignup from './Pages/LoginSignup'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Women_banner from '../src/assets/women_b.jpg'
import Men_banner from './assets/men-b.jpg'
import Kids_banner from './assets/kid_b.jpg'
import Data_product from '../src/assets/data'
import Addtocard from './Pages/Addtocard'
import Viewcard from './Pages/Viewcard'
import Checkout from './Pages/Checkout'
import OrderConfirmation from './Pages/OrderConfirmation'
import Admin from './AdminPanal/Admin'



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>

          <Route path="/" element={<Shop />} />
          <Route path="/Mens" element={<ShopCategory category="Men" limit={10} Banner={Men_banner} />} />

          <Route path="/Womens" element={<ShopCategory category="Women" limit={5} Banner={Women_banner} />} />

          <Route path="/Kids" element={<ShopCategory category="Kids" limit={5} Banner={Kids_banner} />} />
          <Route path="/Product/:ProductId" element={<Product />} />
          <Route path="" element={<Product />} />
          <Route path="/Addtocard" element={<Addtocard />} />
          <Route path="/LoginSignup" element={<LoginSignup />} />
          <Route path="/Viewcard" element={<Viewcard />} />
          <Route path="/Checkout" element={<Checkout />} />
          <Route path="/OrderConfirmation" element={<OrderConfirmation />} />
          <Route path="/Admin" element={<Admin />} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
