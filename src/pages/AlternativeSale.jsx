import React, { useState, useEffect } from 'react';

const FlashSaleWithTimer = () => {
  const [timeLeft, setTimeLeft] = useState(6 * 24 * 60 * 60); // 6 days in seconds

  const products = [
    {
      id: 1,
      discount: '15%',
      name: 'Flat Hill Slingsack',
      originalPrice: '$45.00',
      salePrice: '$38.25',
      image: '/api/placeholder/200/200?text=Bag'
    },
    {
      id: 2,
      discount: '10%',
      name: 'Ocean Blue Ring',
      originalPrice: '$120.00',
      salePrice: '$108.00',
      image: '/api/placeholder/200/200?text=Ring'
    },
    {
      id: 3,
      discount: '25%',
      name: 'Brown Leathered Wallet',
      originalPrice: '$80.00',
      salePrice: '$60.00',
      image: '/api/placeholder/200/200?text=Wallet'
    },
    {
      id: 4,
      discount: '20%',
      name: 'Silverside Wristwatch',
      originalPrice: '$200.00',
      salePrice: '$160.00',
      image: '/api/placeholder/200/200?text=Watch'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    
    return `${days}d ${hours}h ${minutes}m ${secs}s`;
  };

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Countdown */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Flash <span className="text-orange-500">Sale</span>
          </h2>
          <div className="bg-orange-500 text-white py-2 px-6 rounded-full inline-flex items-center mb-4">
            <svg 
              className="w-5 h-5 mr-2" 
              fill="currentColor" 
              viewBox="0 0 20 20" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                fillRule="evenodd" 
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" 
                clipRule="evenodd" 
              />
            </svg>
            <span className="font-semibold">Sale ends in: {formatTime(timeLeft)}</span>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Limited time offers on premium products. Shop now before the deals expire!
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <div className="text-gray-400 text-sm">Product Image</div>
                </div>
                
                {/* Discount Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    {product.discount} OFF
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                
                {/* Price */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-2xl font-bold text-orange-500">{product.salePrice}</span>
                  <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Sold: 72%</span>
                    <span>Available: 28%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: '72%' }}
                    ></div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                    Add to Cart
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:border-orange-500 rounded-lg transition-colors duration-200">
                    <svg 
                      className="w-5 h-5 text-gray-400 hover:text-orange-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
            View All Flash Deals
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashSaleWithTimer;