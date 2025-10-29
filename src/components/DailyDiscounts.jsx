// components/DailyDiscounts.js
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  hover: { scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" },
};

const recentOrders = [
  {
    name: "Chicken Biryani",
    price: "₹220",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Mutton Biryani",
    price: "₹280",
    status: "Preparing",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Veg Biryani",
    price: "₹180",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
];

const lastOrders = [
  {
    name: "Paneer Biryani",
    price: "₹200",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Fish Biryani",
    price: "₹260",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Egg Biryani",
    price: "₹190",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
];

const liveTracking = [
  { title: "Track Order", desc: "Order is being prepared 🍳", progress: "Preparing" },
  { title: "Rider Assigned", desc: "Delivery partner is on the way 🚴", progress: "On the Way" },
  { title: "Arriving Soon", desc: "Your biryani is almost there 😋", progress: "Arriving" },
];

const DailyDiscounts = () => {
  const [activeTab, setActiveTab] = useState("recent");

  const tabs = [
    { key: "recent", label: "Recent Orders" },
    { key: "last", label: "Last Orders" },
    { key: "live", label: "Live Tracking" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-amber-50 to-white px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-amber-600 mb-8">
          Biryani Specials 🍗
        </h2>

        {/* Tabs */}
        <div className="flex justify-center space-x-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-full font-semibold border-2 transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-amber-500 text-white border-amber-500 shadow-md"
                  : "border-gray-300 text-gray-700 hover:border-amber-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Animated Content */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === "recent" && (
              <motion.div
                key="recent"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {recentOrders.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-2xl shadow-md border border-amber-100 hover:shadow-xl transition-all overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5 text-left">
                      <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-gray-600 mb-2">{item.price}</p>
                      <span
                        className={`text-sm font-medium px-3 py-1 rounded-full ${
                          item.status === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === "last" && (
              <motion.div
                key="last"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {lastOrders.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-2xl shadow-md border border-amber-100 hover:shadow-xl transition-all overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5 text-left">
                      <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-gray-600 mb-2">{item.price}</p>
                      <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
                        {item.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === "live" && (
              <motion.div
                key="live"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {liveTracking.map((step, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className="bg-gradient-to-br from-amber-100 to-white rounded-2xl p-6 shadow-sm border border-amber-200 hover:shadow-lg transition-all"
                  >
                    <h3 className="text-xl font-bold text-amber-700 mb-2">{step.title}</h3>
                    <p className="text-gray-700 mb-3">{step.desc}</p>
                    <span className="text-sm bg-amber-200 text-amber-800 px-3 py-1 rounded-full font-medium">
                      {step.progress}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default DailyDiscounts;
