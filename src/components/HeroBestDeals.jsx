"use client";
import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1606755962773-0c9f9ec439f2?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1606756790112-0b6f299b7a4b?auto=format&fit=crop&w=400&q=80",
];

export default function BestDealHero() {
  const [index, setIndex] = React.useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <section className="relative py-16 bg-gradient-to-br from-yellow-50 via-white to-orange-50 flex flex-col items-center">
      {/* 🏷️ Ad Banner */}
      <div className="w-full max-w-7xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
        <div className="absolute top-5 left-5 bg-yellow-400 text-gray-900 text-sm font-bold py-1 px-4 rounded-full shadow-md">
          🔥 Sponsored Ad
        </div>

        {/* 🍔 Left Section */}
        <div className="w-full md:w-[45%] flex flex-col justify-center p-10 md:p-14">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900 mb-5">
            Enjoy <span className="text-yellow-500">Best Deals</span><br />
            on Crispy Sandwiches 🥪
          </h2>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Taste the perfection of freshly baked sandwiches and grab exclusive discounts today.
            Limited time offer – don’t miss your favorite meal!
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-100 text-orange-600 font-semibold py-2 px-4 rounded-full w-max mb-6"
          >
            🕒 Limited Offer: 20% OFF Today!
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full md:w-auto bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            PROCEED TO ORDER
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* 🖼️ Right Section */}
        <div className="w-full md:w-[55%] relative">
          <img
            src={images[index]}
            alt="Deal Banner"
            className="w-full h-full object-cover transition-all duration-700 ease-in-out"
          />

          {/* Floating Offer Card */}
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-5 right-5 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg"
          >
            <h4 className="font-bold text-gray-800 text-lg">Special Combo Deal</h4>
            <p className="text-sm text-gray-500">Sandwich + Fries + Drink</p>
            <p className="text-yellow-600 font-bold mt-1 text-xl">₹149 Only</p>
          </motion.div>

          {/* Carousel Buttons */}
          <div className="absolute inset-0 flex justify-between items-center px-4">
            <button
              onClick={prev}
              className="bg-white/70 hover:bg-white p-2 rounded-full shadow-md"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={next}
              className="bg-white/70 hover:bg-white p-2 rounded-full shadow-md"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* 🍱 Order Cards Section */}
      <div className="w-full max-w-7xl mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {["Recent Order", "Live Order", "Last Order"].map((title, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all"
          >
            <img
              src={images[i % images.length]}
              alt={title}
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm mb-4">
                Delicious crispy sandwich combo with fries & drink.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-600 font-bold text-lg">₹149</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  View
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
