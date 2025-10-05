import React, { useState } from "react";
import { featuredBooks, Book } from "./FeaturedBooks";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

interface SearchFilterProps {
  onSelectBook: (book: Book) => void;
}

const categories = ["ইসলামিক", "সায়েন্স", "ইতিহাস", "টেক", "কোর্স", "ফিকশন"];

const SearchFilter: React.FC<SearchFilterProps> = ({ onSelectBook }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredBooks = featuredBooks.filter((book) => {
    const matchesName = book.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAuthor = book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ? true : book.category === selectedCategory;
    return (matchesName || matchesAuthor) && matchesCategory;
  });

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
          🔍 Search & Filter Books
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          নাম, লেখক বা বিষয়ভিত্তিকভাবে আপনার পছন্দের বই খুঁজে নিন 📚
        </p>
      </div>

      {/* Search + Filter */}
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row gap-4 mb-12 relative z-10">
        {/* Search Box */}
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400" />
          <input
            type="text"
            placeholder="বইয়ের নাম বা লেখক লিখুন..."
            className="w-full pl-10 pr-4 py-3 rounded-lg text-white font-medium focus:outline-none focus:ring-2 focus:ring-green-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <select
          className="p-3 rounded-lg text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-green-400"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">সব ক্যাটাগরি</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Books Grid */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 relative z-10">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <motion.div
              key={book.id}
              className="bg-gradient-to-tr from-purple-700 to-pink-600 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-52 object-cover rounded-t-2xl"
              />
              <div className="p-4 flex flex-col text-white">
                <h3 className="font-bold text-lg truncate">{book.title}</h3>
                <p className="text-sm text-gray-200">{book.author}</p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectBook(book)}
                  className="mt-4 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-md font-semibold text-white text-sm w-full shadow-md hover:shadow-xl"
                >
                  📖 পড়ুন
                </motion.button>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-300 col-span-full text-lg">
            ❌ কোনো বই পাওয়া যায়নি।
          </p>
        )}
      </div>
    </section>
  );
};

export default SearchFilter;
