import React from "react";
import { motion } from "framer-motion";
import { Clock, ShoppingCart } from "lucide-react";

const FlashSaleProducts = () => {
  const products = [
    {
      id: 1,
      discount: "15%",
      name: "Flat Hill Slingsack",
      daysRemaining: "6 days Remaining",
      image: "/api/placeholder/300/300?text=Bag",
    },
    {
      id: 2,
      discount: "10%",
      name: "Ocean Blue Ring",
      daysRemaining: "5 days Remaining",
      image: "/api/placeholder/300/300?text=Ring",
    },
    {
      id: 3,
      discount: "25%",
      name: "Brown Leathered Wallet",
      daysRemaining: "3 days Remaining",
      image: "/api/placeholder/300/300?text=Wallet",
    },
    {
      id: 4,
      discount: "20%",
      name: "Silverside Wristwatch",
      daysRemaining: "2 days Remaining",
      image: "/api/placeholder/300/300?text=Watch",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-orange-50 to-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
            ⚡ Flash <span className="text-orange-500">Sale</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Grab these limited-time offers before the clock runs out!
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover rounded-t-2xl transform group-hover:scale-110 transition-transform duration-500"
                />

                {/* Discount Badge */}
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {product.discount} OFF
                </span>
              </div>

              {/* Info */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between border-t pt-3">
                  <div className="flex items-center text-orange-500 text-sm font-medium">
                    <Clock className="w-4 h-4 mr-1" />
                    {product.daysRemaining}
                  </div>

                  {/* Add to Cart Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-14">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-colors"
          >
            View All Products
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleProducts;
