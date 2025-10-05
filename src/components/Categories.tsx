import React from "react";
import { motion } from "framer-motion";

export const categories = [
  { id: 1, name: "ইসলামিক", colorFrom: "from-purple-600", colorTo: "to-pink-500" },
  { id: 2, name: "সায়েন্স", colorFrom: "from-green-500", colorTo: "to-teal-400" },
  { id: 3, name: "ইতিহাস", colorFrom: "from-yellow-400", colorTo: "to-orange-500" },
  { id: 4, name: "টেক", colorFrom: "from-blue-500", colorTo: "to-indigo-500" },
  { id: 5, name: "কোর্স", colorFrom: "from-pink-500", colorTo: "to-red-500" },
  { id: 6, name: "ফিকশন", colorFrom: "from-purple-400", colorTo: "to-purple-600" },
  // আরও category চাইলে এখানে add করতে পারো
];

const Categories: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-800 via-gray-900 to-black">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-12 drop-shadow-lg">
        🗂️ Categories
      </h2>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            className={`bg-gradient-to-tr ${cat.colorFrom} ${cat.colorTo} rounded-2xl shadow-lg p-6 flex items-center justify-center cursor-pointer`}
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <span className="text-white font-bold text-lg md:text-xl text-center">{cat.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
