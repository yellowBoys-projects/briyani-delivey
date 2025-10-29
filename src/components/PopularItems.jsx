import React from "react";
import PRODUCT_IMAGE_SRC from "../assets/discount-item-1.png";

const PopularItems = () => {
  const items = [
    { id: 1, name: "Cheese Burger", restaurant: "Burger Arena", price: "$3.88", discount: 15 },
    { id: 2, name: "Tofie's Cake", restaurant: "Top Sticks", price: "$4.00", discount: 20 },
    { id: 3, name: "Dancake", restaurant: "Cake World", price: "$1.99", discount: 10 },
    { id: 4, name: "Crispy Sandwich", restaurant: "Fastfood Dine", price: "$3.00", discount: 25 },
    
  ];

  return (
    <section className="bg-gradient-to-b from-orange-50 via-white to-amber-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-3">
            Popular <span className="text-orange-500">Items</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our best-selling dishes loved by foodies like you 🍽️
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center">
          {items.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularItems;

// Card Component
function Card({ item }) {
  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden max-w-xs w-full">
      {/* Image Section */}
      <div className="relative">
        <img
          src={PRODUCT_IMAGE_SRC}
          alt={item.name}
          className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Floating Discount Badge */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-600 to-amber-400 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
          {item.discount}% OFF
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
          <button className="bg-white text-orange-600 font-semibold px-4 py-2 rounded-lg shadow hover:bg-orange-500 hover:text-white transition">
            Add to Cart
          </button>
          <button className="bg-orange-500 text-white font-semibold px-4 py-2 rounded-lg shadow hover:bg-white hover:text-orange-600 transition">
            View Details
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
        <p className="text-gray-500 text-sm mb-1">{item.restaurant}</p>
        <p className="text-orange-600 text-lg font-bold mb-3">{item.price}</p>

        {/* Timer */}
        <div className="inline-block bg-orange-100 text-orange-700 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
          ⏰ 6 days remaining
        </div>
      </div>
    </div>
  );
}
