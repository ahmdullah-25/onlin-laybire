import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  pdf: string;
}

export const featuredBooks: Book[] = [
  { id: 1, title: "ইসলামিক স্টাডিজ", author: "ড. আব্দুল হান্নান", cover: "/books/book1.jpg", pdf: "/pdfs/1.pdf" },
  { id: 2, title: "ওয়েব ডেভেলপমেন্ট", author: "মাহমুদুল হাসান", cover: "/books/book2.jpg", pdf: "/pdfs/2.pdf" },
  { id: 3, title: "ইতিহাসে মুসলিম সভ্যতা", author: "ড. আলী আসগর", cover: "/books/book3.jpg", pdf: "/pdfs/3.pdf" },
  { id: 4, title: "সায়েন্স অ্যান্ড লাইফ", author: "মোহাম্মদ কামরুল", cover: "/books/book4.jpg", pdf: "/pdfs/4.pdf" },
  // আরও বই চাইলে এখানে add করতে পারো
];

const FeaturedBooks: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const speed = 0.5; // pixels per frame, slow & smooth
    let requestId: number;

    const scrollLoop = () => {
      if (scrollContainer) {
        scrollAmount += speed;
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
      }
      requestId = requestAnimationFrame(scrollLoop);
    };

    requestId = requestAnimationFrame(scrollLoop);
    return () => cancelAnimationFrame(requestId);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-purple-700 via-pink-700 to-red-700 relative">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-8 drop-shadow-lg">
        📚 Featured Books
      </h2>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto no-scrollbar px-12"
        style={{ cursor: "grab" }}
      >
        {[...featuredBooks, ...featuredBooks].map((book, idx) => (
          <motion.div
            key={idx}
            className="min-w-[180px] bg-gradient-to-tr from-purple-600 to-pink-600 rounded-2xl shadow-lg flex-shrink-0 overflow-hidden transform transition hover:scale-105"
          >
            <div className="relative w-full h-48 overflow-hidden">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover rounded-t-2xl"
              />
            </div>

            <div className="p-3 text-white flex flex-col">
              <h3 className="font-bold text-lg">{book.title}</h3>
              <p className="text-sm">{book.author}</p>
              <Link to={`/book/${book.id}`}>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 px-3 py-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-md font-semibold text-white text-sm w-full"
                >
                  📖 পড়ুন
                </motion.button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none; 
          scrollbar-width: none; 
        }
      `}</style>
    </section>
  );
};

export default FeaturedBooks;
