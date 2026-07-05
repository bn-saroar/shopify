import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import cart from '../../assets/cart.png'
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const [search, setSearch] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Search:", search);
        // You can navigate or filter products here
    };

    return (
        <div className="navbar sticky top-0 z-50 bg-white shadow-md">
            <div className="all-navitem flex justify-between items-center py-4 px-6">

                {/* Logo */}
                <div className="nav-logo flex items-center gap-2">
                    <Link to="/">
                    <button className="flex items-center gap-2">
                        <img className="w-14" src={logo} alt="logo" />
                        <span className="text-[22px] font-bold">Shopify</span>
                    </button>
                    </Link>
                </div>

                {/* Links */}
                <div className="nav-links">
                    <ul className="flex text-[18px] font-medium gap-6">
                        <li onClick={() => setMenu("home")}>
                            <Link to="/">Home</Link>
                            {menu === "home" && <hr />}
                        </li>
                        <li onClick={() => setMenu("mens")}>
                            <Link to="/Mens">Mens</Link>
                            {menu === "mens" && <hr />}
                        </li>
                        <li onClick={() => setMenu("womens")}>
                            <Link to="/Womens">Womens</Link>
                            {menu === "womens" && <hr />}
                        </li>
                        <li onClick={() => setMenu("kids")}>
                            <Link to="/Kids">Kids</Link>
                            {menu === "kids" && <hr />}
                        </li>
                    </ul>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex items-center border rounded-full px-3 py-1 w-[30%] bg-gray-100">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent outline-none w-full px-2"
                    />
                    <button type="submit" className="text-sm font-semibold">
                        🔍
                    </button>
                </form>

                {/* Actions */}
                <div className="nav-actions flex items-center gap-4">
                    <Link className="btn-login px-4 py-1 border rounded" to="/LoginSignup">
                        Login
                    </Link>
                    <Link to="/Addtocard">
                        <img className="w-15" src={cart} alt="cart" />
                    </Link>
                </div>

            </div>
            <hr className='border-t border-gray-300' />
        </div>
    )
}

export default Navbar;