import React, { useState, useEffect } from "react";
import heroImage from "../assets/hero-image.jpg"; // ⬅️ .jpg দিয়ে import করতে হবে

const HeroSection: React.FC = () => {
  // Dynamic counters
  const [pdfCount] = useState<number>(120);
  const [foldersCount] = useState<number>(8);
  const [sizeGB] = useState<number>(12);

  // Animated numbers
  const [animatedPdf, setAnimatedPdf] = useState<number>(0);
  const [animatedFolders, setAnimatedFolders] = useState<number>(0);
  const [animatedSize, setAnimatedSize] = useState<number>(0);

  useEffect(() => {
    const duration = 1500;
    const stepTime = 30;

    const animate = (
      target: number,
      setter: React.Dispatch<React.SetStateAction<number>>
    ) => {
      let current = 0;
      const increment = Math.ceil(target / (duration / stepTime));
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setter(target);
          clearInterval(interval);
        } else {
          setter(current);
        }
      }, stepTime);
    };

    animate(pdfCount, setAnimatedPdf);
    animate(foldersCount, setAnimatedFolders);
    animate(sizeGB, setAnimatedSize);
  }, [pdfCount, foldersCount, sizeGB]);

  return (
    <section className="py-20 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* ✅ Image */}
        <div className="flex-1">
          <img
            src={heroImage}
            alt="Library Hero"
            className="w-full h-64 lg:h-96 rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* ✅ Right Side Text & Stats */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold animate-pulse text-gray-800">
            স্বাগতম MyLibrary তে!
          </h2>
          <p className="text-lg md:text-xl text-gray-700">
            আপনার সমস্ত প্রয়োজনীয় বই এবং কোর্স এক জায়গায়
          </p>

          {/* Stats Cards */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center lg:justify-start">
            <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl p-6 w-40 shadow-lg transform transition hover:scale-105 hover:rotate-1">
              <p className="font-semibold text-lg">PDF</p>
              <p className="text-3xl font-bold">{animatedPdf}</p>
            </div>
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl p-6 w-40 shadow-lg transform transition hover:scale-105 hover:rotate-1">
              <p className="font-semibold text-lg">Folders</p>
              <p className="text-3xl font-bold">{animatedFolders}</p>
            </div>
            <div className="bg-gradient-to-r from-green-400 to-teal-500 text-white rounded-xl p-6 w-40 shadow-lg transform transition hover:scale-105 hover:rotate-1">
              <p className="font-semibold text-lg">Size</p>
              <p className="text-3xl font-bold">{animatedSize} GB</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
