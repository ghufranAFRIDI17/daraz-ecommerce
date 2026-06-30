import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-daraz-orange mb-4">Daraz.com</h3>
            <p className="text-gray-300 mb-4">
              Your trusted online marketplace for everything you need. 
              Quality products, great prices, fast delivery.
            </p>
            <div className="flex space-x-4">
              <span className="text-2xl cursor-pointer hover:text-daraz-orange">📘</span>
              <span className="text-2xl cursor-pointer hover:text-daraz-orange">📷</span>
              <span className="text-2xl cursor-pointer hover:text-daraz-orange">🐦</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white">FAQs</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">Electronics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Fashion</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Home & Garden</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Sports</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">📞 1-800-DARAZ</li>
              <li className="text-gray-300">✉️ support@daraz.com</li>
              <li className="text-gray-300">🕒 24/7 Support</li>
              <li className="text-gray-300">🚚 Free Shipping</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Daraz.com. All rights reserved. | WAF Assignment 2 - MERN Stack E-commerce
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;