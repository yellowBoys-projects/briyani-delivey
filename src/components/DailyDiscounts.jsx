// components/DailyDiscounts.js
import React from 'react';

const DailyDiscounts = () => {
  return (
    <section className="py-16 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Daily Discounts</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Live Tracking */}
          <div className="bg-orange-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Live Tracking</h3>
            <h4 className="text-xl font-semibold text-gray-800 mb-4">What do you have a taste for?</h4>
            <div className="space-y-3">
              {["Share to be a restaurant", "Discover", "Launch", "BrandLink"].map((item, index) => (
                <button key={index} className="block w-full text-left bg-white rounded-lg px-4 py-3 hover:bg-orange-100 transition-colors">
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Your Order */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Order</h3>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Like tonight here</h4>
                <p className="text-gray-600 text-sm">Full address:</p>
                <p className="text-gray-600 text-sm">All marks:</p>
                <p className="text-gray-600 text-sm">Contact us:</p>
              </div>
            </div>
          </div>

          {/* Install App */}
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Install the app</h3>
            <p className="mb-6">It's never been easier to order food. Look for the finest discounts and you'll be lost in a world of delectable food.</p>
            <div className="space-y-4">
              <button className="w-full bg-black bg-opacity-20 rounded-lg px-4 py-3 hover:bg-opacity-30 transition-colors">
                App Store
              </button>
              <button className="w-full bg-black bg-opacity-20 rounded-lg px-4 py-3 hover:bg-opacity-30 transition-colors">
                Google Play
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DailyDiscounts;