import React from "react";
import { motion } from "framer-motion";

const stats = [
  { id: 1, label: "মোট বই", value: 120 },
  { id: 2, label: "মোট ডাউনলোড", value: 4500 },
  { id: 3, label: "সক্রিয় ইউজার", value: 350 },
];

const Statistics: React.FC = () => (
  <section className="py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 drop-shadow-lg">📊 Statistics</h2>
    <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-8">
      {stats.map((stat) => (
        <motion.div
          key={stat.id}
          className="bg-white/20 backdrop-blur-md rounded-2xl p-6 w-40 text-center"
          whileHover={{ scale: 1.05 }}
        >
          <p className="text-3xl font-bold">{stat.value}</p>
          <p className="text-sm mt-2">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Statistics;
