import React, { useContext } from 'react'
import '../Components/CSS/ShopCategory.css'
// import newproducts from "../assets/newproducts";
import '../assets/data'
// import Item from '../assets/newproducts';
import Dropdown_icon from '../assets/dropdown-icon.png'
import { ShopContext } from '../Context/ShopContext';

const ShopCategory = (props) => {
  const { newproducts } = useContext(ShopContext);
  return (
    <div className='shop-category'>
      <img className='shopcategory-banner pb-2' src={props.Banner} alt="" />
      <div className='shopcategory-indexsort py-5 px-20 bg-gray-200 border-rounded-lg'>
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={Dropdown_icon} alt="" className='h-5' />
        </div>

      </div>
      <div className="shopcategory-products">
        {newproducts.filter((item) => item.category === props.category)
          .slice(0, props.limit).map((item, i) => {
            if (props.category === item.category) {
              return (
                <div key={i} className="product-card">
                  <div className="product-img">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="product-info">
                    <p className="product-name">{item.name}</p>

                    <div className="product-price">
                      <span className="new-price">${item.new_price}</span>
                      <span className="old-price">${item.old_price}</span>
                    </div>

                    <button className="cart-btn">Add to Cart</button>
                  </div>
                </div>
              );
            }
            return null;
          })}
      </div>
      <div className="shopcategory-loadmore">
        <button className='explore-btn'>Explore more</button>
      </div>
    </div>
  )
}

export default ShopCategory
