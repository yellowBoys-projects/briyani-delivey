import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bike, ShoppingBag, Search } from "lucide-react";
import NOODLE_IMAGE_SRC from "../assets/hero-header.png";

const FoodHeroSection = () => {
  const [mode, setMode] = useState("Delivery");
  const [query, setQuery] = useState("");
  const [selectedShop, setSelectedShop] = useState(null);

  const shops = [
    "Burger King",
    "Domino’s Pizza",
    "KFC",
    "Subway",
    "Taco Bell",
    "McDonald’s",
    "Barbeque Nation",
    "A2B Veg Restaurant",
    "Pizza Hut",
    "Paradise Biryani",
  ];

  const filteredShops = shops.filter((shop) =>
    shop.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="relative bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-300 min-h-[85vh] flex items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/30 blur-3xl rounded-full -translate-x-20 -translate-y-20"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/20 blur-3xl rounded-full translate-x-20 translate-y-20"></div>

      <div className="relative max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-6 md:px-10 py-10 sm:py-12 lg:py-16 w-full">
        {/* Left: Text & Search */}
        <motion.div
          className="text-white w-full lg:w-1/2 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Hungry? <br /> Let’s find your meal 🍕
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium max-w-md mx-auto lg:mx-0">
            Choose delivery or pickup and explore restaurants near you instantly.
          </p>

          {/* Tabs */}
          <div className="flex justify-center lg:justify-start space-x-3 sm:space-x-4 mt-4">
            {["Delivery", "Pickup"].map((item) => (
              <motion.button
                key={item}
                onClick={() => setMode(item)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold shadow-md text-sm sm:text-base transition-all ${
                  mode === item
                    ? "bg-white text-orange-600"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                {item === "Delivery" ? (
                  <Bike className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
                <span>{item}</span>
              </motion.button>
            ))}
          </div>

          {/* Search + Suggestions */}
          <div className="bg-white rounded-2xl shadow-xl p-4 mt-6 w-full max-w-md mx-auto lg:mx-0">
            <div className="flex items-center border border-gray-200 rounded-full px-3 py-2">
              <Search className="w-5 h-5 text-orange-500 mr-2" />
              <input
                type="text"
                placeholder={`Search for ${mode === "Delivery" ? "delivery" : "pickup"} shops...`}
                className="flex-grow text-gray-700 text-sm sm:text-base focus:outline-none"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-2 sm:px-5 py-1.5 rounded-full font-semibold transition-all text-sm sm:text-base">
                Find Food
              </button>
            </div>

            {/* Suggestions dropdown */}
            {query && (
              <motion.ul
                className="mt-3 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-h-48 overflow-y-auto"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {filteredShops.length > 0 ? (
                  filteredShops.map((shop, index) => (
                    <motion.li
                      key={index}
                      whileHover={{ scale: 1.02, backgroundColor: "#FFF7ED" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedShop(shop)}
                      className={`cursor-pointer px-4 py-2 text-gray-700 font-medium ${
                        selectedShop === shop ? "bg-orange-100" : ""
                      }`}
                    >
                      {shop}
                    </motion.li>
                  ))
                ) : (
                  <li className="px-4 py-2 text-gray-500 italic">No shops found...</li>
                )}
              </motion.ul>
            )}
          </div>
        </motion.div>

        {/* Right: Hero Image */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center relative mt-10 lg:mt-0"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={NOODLE_IMAGE_SRC}
            alt="Delicious noodles"
            className="w-3/4 sm:w-2/3 md:w-1/2 lg:w-[80%] drop-shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default FoodHeroSection;
