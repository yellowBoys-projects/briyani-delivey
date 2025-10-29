// components/FoodDeliveryHeader.js
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, User, Menu, X } from "lucide-react";
import Logo from "../assets/logo.svg";

const FoodDeliveryHeader = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <img src={Logo} alt="Foodwagon Logo" className="h-9 w-auto" />
          <h1 className="text-xl sm:text-2xl font-extrabold text-orange-500 tracking-wide">
            foodwaGon
          </h1>
        </motion.div>

        {/* Desktop Location + Search + Login */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Location */}
          <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full shadow-inner border border-gray-200">
            <MapPin className="w-5 h-5 text-orange-500 mr-2" />
            <span className="text-sm text-gray-700 font-medium">
              Deliver to:
              <span className="font-semibold text-gray-900 ml-1">
                Mirpur 1, Dhaka
              </span>
            </span>
          </div>

          {/* Search Input */}
          <motion.div
            className="flex items-center border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 shadow-inner"
            whileHover={{ scale: 1.03 }}
          >
            <Search className="w-5 h-5 text-gray-600 mr-1" />
            <input
              type="text"
              placeholder="Search..."
              className={`outline-none bg-transparent text-sm text-gray-700 transition-all duration-300 ${
                isFocused ? "w-40 lg:w-56" : "w-20 lg:w-28"
              }`}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </motion.div>

          {/* Login */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold shadow-md transition-all"
          >
            <User className="w-4 h-4" />
            <span>Login</span>
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-700 hover:text-orange-500"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white shadow-md border-t border-gray-100 px-6 py-4 space-y-4"
          >
            {/* Location */}
            <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
              <MapPin className="w-5 h-5 text-orange-500 mr-2" />
              <span className="text-sm text-gray-700 font-medium">
                Deliver to:
                <span className="font-semibold text-gray-900 ml-1">
                  Mirpur 1, Dhaka
                </span>
              </span>
            </div>

            {/* Search */}
            <div className="flex items-center border border-gray-200 rounded-full px-3 py-2 bg-gray-50 shadow-inner">
              <Search className="w-5 h-5 text-gray-600 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="outline-none bg-transparent text-sm text-gray-700 w-full"
              />
            </div>

            {/* Login Button */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-md transition-all"
            >
              <User className="w-4 h-4" />
              <span>Login</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default FoodDeliveryHeader;
