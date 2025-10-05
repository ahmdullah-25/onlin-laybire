import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  { id: 1, name: "আহমদুল্লাহ", feedback: "MyLibrary থেকে বই পড়া অসাধারণ অভিজ্ঞতা!" },
  { id: 2, name: "সুমাইয়া", feedback: "অনলাইন লাইব্রেরি ব্যবহার সহজ এবং দ্রুত।" },
];

const Testimonials: React.FC = () => (
  <section className="py-16 bg-gray-800 text-white">
    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 drop-shadow-lg">💬 Testimonials</h2>
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {testimonials.map((t) => (
        <motion.div
          key={t.id}
          className="bg-gradient-to-tr from-purple-600 to-pink-500 rounded-2xl p-6 shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <p className="italic">"{t.feedback}"</p>
          <p className="mt-4 font-bold text-right">- {t.name}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Testimonials;
