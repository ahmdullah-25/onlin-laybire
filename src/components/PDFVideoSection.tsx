import React from "react";
import { motion } from "framer-motion";

interface Resource {
  id: number;
  title: string;
  type: "PDF" | "Video";
  link: string;
}

const resources: Resource[] = [
  { id: 1, title: "ইসলামিক স্টাডিজ PDF", type: "PDF", link: "/pdfs/1.pdf" },
  { id: 2, title: "ওয়েব ডেভেলপমেন্ট ভিডিও", type: "Video", link: "/videos/2.mp4" },
];

const PDFVideoSection: React.FC = () => (
  <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 drop-shadow-lg">📁 PDF & Video Courses</h2>
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {resources.map((res) => (
        <motion.div
          key={res.id}
          className="bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl p-6 shadow-lg flex flex-col justify-between"
          whileHover={{ scale: 1.05 }}
        >
          <h3 className="text-lg font-bold">{res.title}</h3>
          <span className="mt-2 text-sm font-semibold">{res.type}</span>
          <a
            href={res.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-4 py-2 bg-green-500 rounded-lg font-semibold hover:bg-teal-500 text-white text-center"
          >
            দেখুন
          </a>
        </motion.div>
      ))}
    </div>
  </section>
);

export default PDFVideoSection;
