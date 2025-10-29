// components/Footer.js
import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const links = {
    Company: ["About Us", "Careers", "Blog", "Contact"],
    Support: ["Help Center", "Partner with Us", "FAQs", "Report Issue"],
    Legal: ["Terms & Conditions", "Privacy Policy", "Refund Policy"],
  };

  return (
    <footer className="bg-gray-950 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <h2 className="text-2xl font-bold text-white">FoodZone 🍔</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Delicious food, fast delivery — your cravings satisfied anytime,
            anywhere.
          </p>
          <div className="flex space-x-4 mt-4">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.2 }}
                href="#"
                className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Links */}
        {Object.entries(links).map(([title, items], i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
            <ul className="space-y-2">
              {items.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
          <p className="text-sm text-gray-400">
            Subscribe to get exclusive offers and new food updates.
          </p>
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 bg-gray-800 text-sm rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg text-sm font-medium">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FoodZone. All rights reserved. <br />
        Made with ❤️ by <span className="text-orange-400">Baskar Dev</span>
      </div>
    </footer>
  );
};

export default Footer;
