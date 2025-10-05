import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaBook } from "react-icons/fa";

const Footer: React.FC = () => (
  <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-black text-white py-12 relative overflow-hidden">
    {/* Top Wave Shape */}
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16">
        <path
          d="M0,0V46.29c47.09,22,98.57,29.05,146.26,17.46C230.63,51.38,284.44,12.27,339.86,2.14,411.54-10.51,482,19.18,554.3,33.77,611.9,45.82,670,47.93,728.52,37.12,786.31,26.5,842.73,1.58,900,0c63.67-1.72,127.05,20.82,190.79,35.27C1144.3,52.84,1197.67,64.42,1200,65V0Z"
          className="fill-current text-gray-900"
        ></path>
      </svg>
    </div>

    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
      {/* Logo / Name */}
      <div className="flex items-center gap-2">
        <FaBook className="text-green-400 text-3xl" />
        <span className="text-2xl font-bold tracking-wide">MyLibrary</span>
      </div>

      {/* Links */}
      <p className="text-gray-300 text-sm md:text-base">© 2025 MyLibrary. All Rights Reserved.</p>

      {/* Social Icons */}
      <div className="flex gap-5">
        <a
          href="#"
          className="p-3 rounded-full bg-purple-700 hover:bg-green-500 transition-all duration-300 shadow-lg"
        >
          <FaFacebookF />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-purple-700 hover:bg-green-500 transition-all duration-300 shadow-lg"
        >
          <FaTwitter />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-purple-700 hover:bg-green-500 transition-all duration-300 shadow-lg"
        >
          <FaLinkedinIn />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-purple-700 hover:bg-green-500 transition-all duration-300 shadow-lg"
        >
          <FaInstagram />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
