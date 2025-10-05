import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTASection: React.FC = () => (
  <section className="py-20 bg-gradient-to-r from-green-500 to-teal-500 text-white text-center">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg">🚀 এখনই পড়া শুরু করুন!</h2>
    <p className="text-lg mb-8">সবচেয়ে জনপ্রিয় বই এবং কোর্স এক জায়গায়। আজই যোগ দিন।</p>
    <Link to="/signup">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 bg-white text-green-600 font-bold rounded-lg shadow-lg hover:bg-gray-100"
      >
        Join Now
      </motion.button>
    </Link>
  </section>
);

export default CTASection;
