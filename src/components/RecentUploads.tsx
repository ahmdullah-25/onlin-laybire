import React from "react";
import { motion } from "framer-motion";
import { featuredBooks } from "./FeaturedBooks";

const RecentUploads: React.FC = () => (
  <section className="py-16 bg-gray-900 text-white">
    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 drop-shadow-lg">🆕 Recent Uploads</h2>
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {featuredBooks.map((book) => (
        <motion.div
          key={book.id}
          className="bg-gradient-to-tr from-purple-600 to-pink-600 rounded-2xl shadow-lg overflow-hidden"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-48 object-cover rounded-t-2xl"
          />
          <div className="p-4 text-white">
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-sm">{book.author}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default RecentUploads;
