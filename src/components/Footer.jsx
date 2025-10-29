// components/Footer.js
import React from 'react';

const Footer = () => {
  const cities = [
    ["San Francisco", "Miami", "San Diego", "East Bay", "Long Beach"],
    ["Los Angeles", "Washington DC", "Seattle", "Portland", "Nashville"],
    ["New York City", "Orange County", "Atlanta", "Charlotte", "Denver"],
    ["Chicago", "Phoenix", "Las Vegas", "Sacramento", "OldJohans City"],
    ["Columbus", "New Mexico", "Albuquerque", "Sacramento", "New Orleans"]
  ];

  const footerLinks = {
    "COMPANY": ["About Us", "Team", "Careers", "blog"],
    "CONTACT": ["Help & Support", "Partner with us", "Ride with us"],
    "LEGAL": ["Terms & Conditions", "Refund & Cancellation", "Privacy Policy", "Cookie Policy"]
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Cities */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-8 text-center">OUR TOP CITIES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {cities.map((column, columnIndex) => (
              <div key={columnIndex} className="space-y-2">
                {column.map((city, cityIndex) => (
                  <div key={cityIndex} className="text-gray-300 hover:text-white cursor-pointer transition-colors">
                    {city}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-lg mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">FOLLOW US</h4>
            <p className="text-gray-400 mb-4">Receive exclusive offers and discounts in your mailbox</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter Email" 
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              All rights Reserved © Your Company, 2021
            </div>
            <div className="text-gray-400 text-sm">
              Made with <span className="text-red-500">♥</span> by ThevenWagner
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;