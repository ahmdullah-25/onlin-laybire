import React from "react";
import { useParams, Link } from "react-router-dom";
import { featuredBooks } from "./FeaturedBooks";
import { motion } from "framer-motion";

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const book = featuredBooks.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-bold text-red-600">
        ❌ বই পাওয়া যায়নি!
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-20 px-6 flex items-center justify-center">
      <motion.div
        className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Book Cover */}
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-80 object-cover"
        />

        {/* Book Info */}
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900">{book.title}</h2>
          <p className="text-gray-700 mt-2">✍️ {book.author}</p>
          <p className="text-gray-600 mt-4">{book.description}</p>

          {/* Read Now Button */}
          <motion.a
            href={`/pdfs/${book.id}.pdf`} // এখানে pdf ফাইল রাখবে public/pdfs/ ফোল্ডারে
            target="_blank"
            whileTap={{ scale: 0.95 }}
            className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold rounded-lg shadow-md hover:from-teal-500 hover:to-green-600 transition"
          >
            📖 Read Now
          </motion.a>

          <div className="mt-4">
            <Link
              to="/"
              className="text-indigo-600 hover:underline font-medium"
            >
              ← ফিরে যান
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BookDetails;
