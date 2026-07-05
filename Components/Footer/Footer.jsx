import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-200">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <div>
          <h1 className="text-2xl font-bold text-white">ShopX</h1>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">
            Your one-stop shop for modern fashion & trending products. Quality
            products with fast delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer transition">Home</li>
            <li className="hover:text-white cursor-pointer transition">Shop</li>
            <li className="hover:text-white cursor-pointer transition">About</li>
            <li className="hover:text-white cursor-pointer transition">
              Contact
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-lg font-semibold text-white">Support</h2>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer transition">FAQ</li>
            <li className="hover:text-white cursor-pointer transition">
              Shipping
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Returns
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Privacy Policy
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold text-white">Newsletter</h2>
          <p className="text-sm text-gray-400 mt-3">
            Subscribe to get special offers & updates.
          </p>

          <div className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-l-xl bg-gray-900 text-sm text-white outline-none border border-gray-800 focus:border-white"
            />
            <button className="px-4 py-2 bg-white text-black rounded-r-xl font-semibold hover:bg-gray-200 transition">
              Join
            </button>
          </div>

          {/* Social */}
          <div className="flex gap-3 mt-5 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition">
              Facebook
            </a>
            <a href="#" className="hover:text-white transition">
              Instagram
            </a>
            <a href="#" className="hover:text-white transition">
              Twitter
            </a>
            <a href="#" className="hover:text-white transition">
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ShopX. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Made with ❤️ by ShopX Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
