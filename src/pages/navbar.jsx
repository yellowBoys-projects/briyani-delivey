import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, User } from "lucide-react";
import Logo from "../assets/logo.svg";

const FoodDeliveryHeader = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <img src={Logo} alt="Foodwagon Logo" className="h-9 w-auto" />
          <h1 className="text-2xl font-extrabold text-orange-500 tracking-wide">
            foodwaGon
          </h1>
        </motion.div>

        {/* Delivery Location */}
        <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-full shadow-inner border border-gray-200">
          <MapPin className="w-5 h-5 text-orange-500 mr-2" />
          <span className="text-sm text-gray-700 font-medium">
            Deliver to:{" "}
            <span className="font-semibold text-gray-900 ml-1">
              Mirpur 1 Bus Stand, Dhaka
            </span>
          </span>
        </div>

        {/* Search + Login */}
        <div className="flex items-center space-x-4">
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
                isFocused ? "w-40" : "w-20"
              }`}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </motion.div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold shadow-md transition-all"
          >
            <User className="w-4 h-4" />
            <span>Login</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default FoodDeliveryHeader;
